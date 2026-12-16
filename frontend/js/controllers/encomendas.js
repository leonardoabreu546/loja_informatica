angular.module('lojaInformatica')
  // Estados para os quais uma encomenda pode passar a partir do estado atual.
  .constant('ESTADOS_SEGUINTES', {
    Pendente: ['Paga', 'Cancelada'],
    Paga: ['Enviada', 'Cancelada'],
    Enviada: ['Entregue'],
    Entregue: [],
    Cancelada: []
  })

  .controller('EncomendaListaController', ['$location', 'api', 'avisos', 'eliminarRegisto', 'listaPaginada', 'ESTADOS_SEGUINTES',
    function ($location, api, avisos, eliminarRegisto, listaPaginada, ESTADOS_SEGUINTES) {
      const vm = this;

      vm.estados = Object.keys(ESTADOS_SEGUINTES);

      // Os filtros ficam no endereço, por exemplo #!/encomendas?cliente=<id>,
      // para a lista de clientes poder abrir o histórico de um cliente.
      const { cliente, estado } = $location.search();
      vm.lista = listaPaginada(api.encomendas, { cliente, estado });

      api.clientes.listar({ limit: 1000 })
        .then(resposta => { vm.clientes = resposta.data; })
        .catch(erro => avisos.erro(erro));

      // Mudar o endereço volta a carregar a rota, já com os novos filtros.
      vm.filtrar = () => $location.search(vm.lista.filtros);
      vm.limparFiltros = () => $location.search({});

      // A API recusa eliminar encomendas enviadas ou entregues.
      vm.podeEliminar = encomenda => !['Enviada', 'Entregue'].includes(encomenda.estado);

      vm.eliminar = encomenda => {
        eliminarRegisto({
          recurso: api.encomendas,
          id: encomenda._id,
          nome: `encomenda de ${encomenda.cliente ? encomenda.cliente.nome : 'cliente eliminado'}`,
          nota: 'As quantidades voltam ao stock. Esta ação não pode ser anulada.'
        }).then(eliminada => { if (eliminada) vm.lista.carregar(); });
      };
    }])

  .controller('EncomendaCriarController', ['$location', 'api', 'avisos', function ($location, api, avisos) {
    const vm = this;

    vm.encomenda = {};
    vm.linhas = [{ quantidade: 1 }];

    api.clientes.listar({ ativo: true, limit: 1000 })
      .then(resposta => { vm.clientes = resposta.data; })
      .catch(erro => avisos.erro(erro));

    function carregarProdutos() {
      return api.produtos.listar({ ativo: true, limit: 1000 }).then(resposta => {
        vm.produtos = resposta.data;
        // Mantém as escolhas já feitas, mas com o preço e o stock atualizados.
        vm.linhas.forEach(linha => {
          linha.produto = linha.produto && vm.produtos.find(produto => produto._id === linha.produto._id);
        });
      });
    }

    vm.adicionarLinha = () => vm.linhas.push({ quantidade: 1 });
    vm.removerLinha = indice => vm.linhas.splice(indice, 1);

    // Um produto sem stock, ou já escolhido noutra linha, não pode ser escolhido.
    vm.indisponivel = (produto, linhaAtual) => produto.stock < 1 ||
      vm.linhas.some(linha => linha !== linhaAtual && linha.produto === produto);

    vm.subtotal = linha => linha.produto ? linha.produto.preco * (linha.quantidade || 0) : 0;
    vm.total = () => vm.linhas.reduce((soma, linha) => soma + vm.subtotal(linha), 0);

    vm.guardar = formulario => {
      if (formulario.$invalid) {
        avisos.erro('Corrige os campos assinalados.');
        return;
      }

      // O nome, o preço e o total são calculados pela API a partir do produto.
      const dados = {
        cliente: vm.encomenda.cliente,
        observacoes: vm.encomenda.observacoes,
        itens: vm.linhas.map(linha => ({ produto: linha.produto._id, quantidade: linha.quantidade }))
      };

      vm.aGuardar = true;
      api.encomendas.criar(dados)
        .then(() => {
          avisos.sucesso('Encomenda criada e stock atualizado.');
          $location.path('/encomendas');
        })
        .catch(erro => {
          avisos.erro(erro);
          // O stock pode ter mudado desde que o formulário foi aberto.
          return carregarProdutos().catch(angular.noop);
        })
        .finally(() => { vm.aGuardar = false; });
    };

    carregarProdutos().catch(erro => avisos.erro(erro));
  }])

  .controller('EncomendaEditarController', ['$location', '$routeParams', 'api', 'avisos', 'ESTADOS_SEGUINTES',
    function ($location, $routeParams, api, avisos, ESTADOS_SEGUINTES) {
      const vm = this;

      api.encomendas.obter($routeParams.id)
        .then(encomenda => {
          vm.encomenda = encomenda;
          vm.estadoOriginal = encomenda.estado;
          vm.estados = [encomenda.estado, ...ESTADOS_SEGUINTES[encomenda.estado]];
        })
        .catch(erro => {
          avisos.erro(erro);
          $location.path('/encomendas');
        });

      vm.guardar = formulario => {
        if (formulario.$invalid) {
          avisos.erro('Corrige os campos assinalados.');
          return;
        }

        vm.aGuardar = true;
        api.encomendas.atualizar(vm.encomenda._id, vm.encomenda)
          .then(() => {
            avisos.sucesso('Encomenda guardada.');
            $location.path('/encomendas');
          })
          .catch(erro => avisos.erro(erro))
          .finally(() => { vm.aGuardar = false; });
      };
    }]);

angular.module('lojaInformatica')
  // Categorias, marcas e fornecedores para as listas de escolha dos produtos.
  .factory('opcoesProduto', ['$q', 'api', function ($q, api) {
    return () => $q.all({
      categorias: api.categorias.listar(),
      marcas: api.marcas.listar(),
      fornecedores: api.fornecedores.listar()
    });
  }])

  .controller('ProdutoListaController', ['api', 'avisos', 'eliminarRegisto', 'listaPaginada', 'opcoesProduto',
    function (api, avisos, eliminarRegisto, listaPaginada, opcoesProduto) {
      const vm = this;

      vm.lista = listaPaginada(api.produtos, {});

      opcoesProduto()
        .then(opcoes => { vm.opcoes = opcoes; })
        .catch(erro => avisos.erro(erro));

      vm.limparFiltros = () => {
        vm.lista.filtros = {};
        vm.lista.filtrar();
      };

      vm.eliminar = produto => {
        eliminarRegisto({
          recurso: api.produtos,
          id: produto._id,
          nome: produto.nome,
          nota: 'As encomendas antigas mantêm o nome e o preço, mas perdem a ligação ao produto. ' +
            'Para só o retirar de venda, edita-o e desativa-o.'
        }).then(eliminado => { if (eliminado) vm.lista.carregar(); });
      };
    }])

  .controller('ProdutoFormController', ['$location', '$routeParams', 'api', 'avisos', 'opcoesProduto',
    function ($location, $routeParams, api, avisos, opcoesProduto) {
      const vm = this;

      vm.id = $routeParams.id;
      vm.produto = { stock: 0, ativo: true };

      opcoesProduto()
        .then(opcoes => { vm.opcoes = opcoes; })
        .catch(erro => avisos.erro(erro));

      if (vm.id) {
        api.produtos.obter(vm.id)
          .then(produto => {
            // A API devolve as referências preenchidas; o formulário só precisa dos ids.
            ['categoria', 'marca', 'fornecedor'].forEach(campo => {
              produto[campo] = produto[campo] && produto[campo]._id;
            });
            vm.produto = produto;
          })
          .catch(erro => {
            avisos.erro(erro);
            $location.path('/produtos');
          });
      }

      vm.guardar = formulario => {
        if (formulario.$invalid) {
          avisos.erro('Corrige os campos assinalados.');
          return;
        }

        vm.aGuardar = true;
        api.produtos.guardar(vm.id, vm.produto)
          .then(() => {
            avisos.sucesso('Produto guardado.');
            $location.path('/produtos');
          })
          .catch(erro => avisos.erro(erro))
          .finally(() => { vm.aGuardar = false; });
      };
    }]);

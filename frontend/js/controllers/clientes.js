angular.module('lojaInformatica')
  .controller('ClienteListaController', ['api', 'eliminarRegisto', 'listaPaginada', function (api, eliminarRegisto, listaPaginada) {
    const vm = this;

    vm.lista = listaPaginada(api.clientes, {});

    vm.limparFiltros = () => {
      vm.lista.filtros = {};
      vm.lista.filtrar();
    };

    vm.moradaPrincipal = cliente => cliente.moradas.find(morada => morada.principal) || cliente.moradas[0];

    vm.eliminar = cliente => {
      eliminarRegisto({
        recurso: api.clientes,
        id: cliente._id,
        nome: cliente.nome,
        usadoEm: { recurso: api.encomendas, filtro: { cliente: cliente._id }, texto: 'encomendas associadas' }
      }).then(eliminado => { if (eliminado) vm.lista.carregar(); });
    };
  }])

  .controller('ClienteFormController', ['$location', '$routeParams', 'api', 'avisos', function ($location, $routeParams, api, avisos) {
    const vm = this;

    vm.id = $routeParams.id;
    vm.cliente = { ativo: true, moradas: [{}] };
    vm.indicePrincipal = 0;

    if (vm.id) {
      api.clientes.obter(vm.id)
        .then(cliente => {
          vm.cliente = cliente;
          vm.indicePrincipal = Math.max(0, cliente.moradas.findIndex(morada => morada.principal));
        })
        .catch(erro => {
          avisos.erro(erro);
          $location.path('/clientes');
        });
    }

    vm.adicionarMorada = () => vm.cliente.moradas.push({});

    vm.removerMorada = indice => {
      vm.cliente.moradas.splice(indice, 1);
      if (indice === vm.indicePrincipal) vm.indicePrincipal = 0;
      else if (indice < vm.indicePrincipal) vm.indicePrincipal--;
    };

    vm.guardar = formulario => {
      if (formulario.$invalid) {
        avisos.erro('Corrige os campos assinalados.');
        return;
      }

      // Só pode haver uma morada principal.
      vm.cliente.moradas.forEach((morada, indice) => {
        morada.principal = indice === vm.indicePrincipal;
      });

      vm.aGuardar = true;
      api.clientes.guardar(vm.id, vm.cliente)
        .then(() => {
          avisos.sucesso('Cliente guardado.');
          $location.path('/clientes');
        })
        .catch(erro => avisos.erro(erro))
        .finally(() => { vm.aGuardar = false; });
    };
  }]);

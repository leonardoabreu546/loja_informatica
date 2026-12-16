angular.module('lojaInformatica')
  .controller('CategoriaListaController', ['api', 'avisos', 'eliminarRegisto', function (api, avisos, eliminarRegisto) {
    const vm = this;

    function carregar() {
      api.categorias.listar()
        .then(categorias => { vm.categorias = categorias; })
        .catch(erro => avisos.erro(erro));
    }

    vm.eliminar = categoria => {
      eliminarRegisto({
        recurso: api.categorias,
        id: categoria._id,
        nome: categoria.nome,
        usadoEm: { recurso: api.produtos, filtro: { categoria: categoria._id }, texto: 'produtos associados' }
      }).then(eliminado => { if (eliminado) carregar(); });
    };

    carregar();
  }])

  .controller('CategoriaFormController', ['$location', '$routeParams', 'api', 'avisos', function ($location, $routeParams, api, avisos) {
    const vm = this;

    vm.id = $routeParams.id;
    vm.categoria = { ativa: true };

    if (vm.id) {
      api.categorias.obter(vm.id)
        .then(categoria => { vm.categoria = categoria; })
        .catch(erro => {
          avisos.erro(erro);
          $location.path('/categorias');
        });
    }

    vm.guardar = formulario => {
      if (formulario.$invalid) {
        avisos.erro('Corrige os campos assinalados.');
        return;
      }

      vm.aGuardar = true;
      api.categorias.guardar(vm.id, vm.categoria)
        .then(() => {
          avisos.sucesso('Categoria guardada.');
          $location.path('/categorias');
        })
        .catch(erro => avisos.erro(erro))
        .finally(() => { vm.aGuardar = false; });
    };
  }]);

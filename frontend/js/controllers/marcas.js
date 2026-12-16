angular.module('lojaInformatica')
  .controller('MarcaListaController', ['api', 'avisos', 'eliminarRegisto', function (api, avisos, eliminarRegisto) {
    const vm = this;

    function carregar() {
      api.marcas.listar()
        .then(marcas => { vm.marcas = marcas; })
        .catch(erro => avisos.erro(erro));
    }

    vm.eliminar = marca => {
      eliminarRegisto({
        recurso: api.marcas,
        id: marca._id,
        nome: marca.nome,
        usadoEm: { recurso: api.produtos, filtro: { marca: marca._id }, texto: 'produtos associados' }
      }).then(eliminado => { if (eliminado) carregar(); });
    };

    carregar();
  }])

  .controller('MarcaFormController', ['$location', '$routeParams', 'api', 'avisos', function ($location, $routeParams, api, avisos) {
    const vm = this;

    vm.id = $routeParams.id;
    vm.marca = {};

    if (vm.id) {
      api.marcas.obter(vm.id)
        .then(marca => { vm.marca = marca; })
        .catch(erro => {
          avisos.erro(erro);
          $location.path('/marcas');
        });
    }

    vm.guardar = formulario => {
      if (formulario.$invalid) {
        avisos.erro('Corrige os campos assinalados.');
        return;
      }

      vm.aGuardar = true;
      api.marcas.guardar(vm.id, vm.marca)
        .then(() => {
          avisos.sucesso('Marca guardada.');
          $location.path('/marcas');
        })
        .catch(erro => avisos.erro(erro))
        .finally(() => { vm.aGuardar = false; });
    };
  }]);

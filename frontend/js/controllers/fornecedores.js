angular.module('lojaInformatica')
  .controller('FornecedorListaController', ['api', 'avisos', 'eliminarRegisto', function (api, avisos, eliminarRegisto) {
    const vm = this;

    function carregar() {
      api.fornecedores.listar()
        .then(fornecedores => { vm.fornecedores = fornecedores; })
        .catch(erro => avisos.erro(erro));
    }

    vm.eliminar = fornecedor => {
      eliminarRegisto({
        recurso: api.fornecedores,
        id: fornecedor._id,
        nome: fornecedor.nome,
        usadoEm: { recurso: api.produtos, filtro: { fornecedor: fornecedor._id }, texto: 'produtos associados' }
      }).then(eliminado => { if (eliminado) carregar(); });
    };

    carregar();
  }])

  .controller('FornecedorFormController', ['$location', '$routeParams', 'api', 'avisos', function ($location, $routeParams, api, avisos) {
    const vm = this;

    vm.id = $routeParams.id;
    vm.fornecedor = {};

    if (vm.id) {
      api.fornecedores.obter(vm.id)
        .then(fornecedor => { vm.fornecedor = fornecedor; })
        .catch(erro => {
          avisos.erro(erro);
          $location.path('/fornecedores');
        });
    }

    // A morada é opcional, mas se um campo for preenchido a API exige os três.
    vm.moradaIniciada = () => Object.values(vm.fornecedor.morada || {}).some(valor => valor);

    vm.guardar = formulario => {
      if (formulario.$invalid) {
        avisos.erro('Corrige os campos assinalados.');
        return;
      }

      vm.aGuardar = true;
      api.fornecedores.guardar(vm.id, vm.fornecedor)
        .then(() => {
          avisos.sucesso('Fornecedor guardado.');
          $location.path('/fornecedores');
        })
        .catch(erro => avisos.erro(erro))
        .finally(() => { vm.aGuardar = false; });
    };
  }]);

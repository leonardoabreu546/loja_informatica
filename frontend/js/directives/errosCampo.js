// Mostra o erro de validação de um campo depois de este ser visitado ou de o formulário ser submetido.
// Uso: <erros-campo campo="form.nif" formato="O NIF tem 9 dígitos."></erros-campo>
angular.module('lojaInformatica')
  .directive('errosCampo', function () {
    return {
      restrict: 'E',
      require: '^^form',
      scope: { campo: '<', formato: '@' },
      templateUrl: 'views/erros-campo.html',
      link(scope, elemento, atributos, formulario) {
        scope.formulario = formulario;
      }
    };
  });

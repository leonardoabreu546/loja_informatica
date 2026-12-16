// Permite letras, números, espaços e traços no código postal (formato internacional)
angular.module('lojaInformatica')
  .directive('apenasCodigoPostal', function() {
    return {
      restrict: 'A',
      require: 'ngModel',
      link: function(scope, element, attrs, ngModel) {
        element.on('keypress', function(e) {
          const char = String.fromCharCode(e.which || e.keyCode);
          if (!/^[\w\s\-]$/.test(char)) {
            e.preventDefault();
          }
        });
      }
    };
  });
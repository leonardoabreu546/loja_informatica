// Bloqueia a digitação de letras no campo de telefone
angular.module('lojaInformatica')
  .directive('apenasTelefone', function() {
    return {
      restrict: 'A',
      require: 'ngModel',
      link: function(scope, element, attrs, ngModel) {
        element.on('keypress', function(e) {
          const char = String.fromCharCode(e.which || e.keyCode);
          if (!/^[\d\s\+\-]$/.test(char)) {
            e.preventDefault();
          }
        });
      }
    };
  });
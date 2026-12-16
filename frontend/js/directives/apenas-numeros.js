// Bloqueia a digitação de letras em campos numéricos (telefone, código-postal, NIF)
angular.module('lojaInformatica')
  .directive('apenasNumeros', function() {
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
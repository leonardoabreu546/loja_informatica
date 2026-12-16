// Mostra o stock com 10 pinos. Como 10 é o limite de stock reduzido,
// os pinos só começam a apagar-se quando o produto entra nesse limite.
angular.module('lojaInformatica')
  .constant('STOCK_REDUZIDO', 10)
  .directive('medidorStock', ['STOCK_REDUZIDO', function (STOCK_REDUZIDO) {
    return {
      restrict: 'E',
      scope: { valor: '<' },
      template: `
        <span class="stock" ng-class="nivel()">
          <span class="stock-valor">{{valor}}</span>
          <span class="pinos" aria-hidden="true">
            <i ng-repeat="pino in pinos" ng-class="{aceso: pino <= valor}"></i>
          </span>
          <span class="stock-texto">{{textos[nivel()]}}</span>
        </span>`,
      link(scope) {
        scope.pinos = Array.from({ length: STOCK_REDUZIDO }, (_, i) => i + 1);
        scope.textos = { critico: 'Crítico', baixo: 'Baixo' };
        scope.nivel = () => {
          if (scope.valor <= STOCK_REDUZIDO / 2) return 'critico';
          return scope.valor <= STOCK_REDUZIDO ? 'baixo' : 'normal';
        };
      }
    };
  }]);

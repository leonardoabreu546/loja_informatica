// Caixa de diálogo que mostra a pergunta do serviço "confirmar".
angular.module('lojaInformatica')
  .directive('caixaConfirmacao', ['confirmar', function (confirmar) {
    return {
      restrict: 'E',
      scope: {},
      template: `
        <dialog aria-labelledby="pergunta-confirmacao">
          <p id="pergunta-confirmacao">{{texto}}</p>
          <div class="acoes">
            <button type="button" class="botao perigo" ng-click="responder(true)">Eliminar</button>
            <button type="button" class="botao secundario" ng-click="responder(false)" autofocus>Cancelar</button>
          </div>
        </dialog>`,
      link(scope, elemento) {
        const dialogo = elemento.find('dialog')[0];

        scope.responder = resposta => {
          dialogo.close();
          confirmar.responder(resposta);
        };

        // A tecla Escape equivale a cancelar.
        dialogo.addEventListener('cancel', evento => {
          evento.preventDefault();
          scope.$apply(() => scope.responder(false));
        });

        scope.$watch(() => confirmar.pergunta, pergunta => {
          if (!pergunta) return;
          scope.texto = pergunta;
          dialogo.showModal();
        });
      }
    };
  }]);

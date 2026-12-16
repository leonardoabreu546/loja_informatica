// Pede uma confirmação ao utilizador. Devolve uma promessa com true ou false.
angular.module('lojaInformatica')
  .factory('confirmar', ['$q', function ($q) {
    let pedido;

    function confirmar(pergunta) {
      pedido = $q.defer();
      confirmar.pergunta = pergunta;
      return pedido.promise;
    }

    confirmar.pergunta = null;
    confirmar.responder = resposta => {
      confirmar.pergunta = null;
      pedido.resolve(resposta);
    };

    return confirmar;
  }]);

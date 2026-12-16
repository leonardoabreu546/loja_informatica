// Mensagens de sucesso e de erro mostradas no fundo do ecrã.
angular.module('lojaInformatica')
  .factory('avisos', ['$timeout', function ($timeout) {
    const NOMES_CAMPOS = { nome: 'nome', nif: 'NIF', email: 'email', sku: 'SKU' };
    let temporizador;

    function textoDoErro(erro) {
      if (angular.isString(erro)) return erro;
      if (!erro || erro.status === undefined) return 'Ocorreu um erro inesperado.';
      if (erro.status === -1) return 'Não foi possível contactar a API. Confirma que o backend está a correr.';

      const texto = (erro.data && erro.data.error) || 'A API devolveu um erro.';
      const repetido = texto.match(/E11000.*dup key: \{ (\w+):/);
      if (repetido) return `Já existe um registo com este ${NOMES_CAMPOS[repetido[1]] || repetido[1]}.`;
      if (/Cast to ObjectId failed/.test(texto)) return 'O registo pedido não existe.';
      return texto.replace(/^.*validation failed: /i, '');
    }

    const avisos = {
      atual: null,
      sucesso(texto) {
        avisos.limpar();
        avisos.atual = { tipo: 'sucesso', texto };
        temporizador = $timeout(avisos.limpar, 5000);
      },
      // Aceita um texto ou a resposta de erro do $http.
      erro(erro) {
        avisos.limpar();
        avisos.atual = { tipo: 'erro', texto: textoDoErro(erro) };
      },
      limpar() {
        $timeout.cancel(temporizador);
        avisos.atual = null;
      }
    };

    return avisos;
  }]);

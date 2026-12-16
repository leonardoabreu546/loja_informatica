// Lista com filtros e paginação, usada nos produtos, clientes e encomendas.
angular.module('lojaInformatica')
  .factory('listaPaginada', ['avisos', function (avisos) {
    return function (recurso, filtros) {
      let ultimoPedido = 0;

      const lista = {
        filtros,
        dados: [],
        pagina: 1,
        paginas: 1,
        total: 0,
        carregada: false,
        carregar() {
          const pedido = ++ultimoPedido;

          return recurso.listar({ ...lista.filtros, page: lista.pagina, limit: 10 })
            .then(resposta => {
              // Ignora respostas antigas que cheguem depois de um filtro mais recente.
              if (pedido !== ultimoPedido) return;

              // A página pode deixar de existir depois de eliminar o seu último registo.
              if (resposta.pages > 0 && lista.pagina > resposta.pages) {
                lista.pagina = resposta.pages;
                return lista.carregar();
              }

              lista.dados = resposta.data;
              lista.total = resposta.total;
              lista.paginas = resposta.pages || 1;
              lista.carregada = true;
            })
            .catch(erro => avisos.erro(erro));
        },
        filtrar() {
          lista.pagina = 1;
          return lista.carregar();
        },
        mudarPagina(pagina) {
          lista.pagina = pagina;
          return lista.carregar();
        }
      };

      lista.carregar();
      return lista;
    };
  }]);

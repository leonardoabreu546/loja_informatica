// Único ponto de contacto com a API. Cada coleção tem as mesmas operações CRUD.
angular.module('lojaInformatica')
  .factory('api', ['$http', 'API_URL', function ($http, API_URL) {
    const CAMPOS_DO_SISTEMA = ['_id', '__v', 'createdAt', 'updatedAt'];

    function estaVazio(valor) {
      return valor === undefined || valor === null || valor === '' ||
        (angular.isObject(valor) && !angular.isArray(valor) && Object.keys(valor).length === 0);
    }

    // Os campos opcionais vazios não são enviados: uma string vazia no NIF, por exemplo,
    // contaria como valor repetido no índice único. Na edição, o $unset apaga o valor antigo.
    function preparar(registo, aEditar) {
      const dados = {};
      const apagar = {};

      Object.keys(registo).forEach(campo => {
        if (CAMPOS_DO_SISTEMA.includes(campo)) return;

        let valor = registo[campo];
        if (angular.isObject(valor) && !angular.isArray(valor)) {
          valor = Object.fromEntries(Object.entries(valor).filter(([, v]) => !estaVazio(v)));
        }

        if (!estaVazio(valor)) dados[campo] = valor;
        else if (aEditar) apagar[campo] = 1;
      });

      if (Object.keys(apagar).length) dados.$unset = apagar;
      return dados;
    }

    function recurso(caminho) {
      const url = `${API_URL}/${caminho}`;
      const corpo = resposta => resposta.data;

      return {
        listar: filtros => $http.get(url, { params: filtros }).then(corpo),
        obter: id => $http.get(`${url}/${id}`).then(corpo),
        criar: registo => $http.post(url, preparar(registo, false)).then(corpo),
        atualizar: (id, registo) => $http.put(`${url}/${id}`, preparar(registo, true)).then(corpo),
        eliminar: id => $http.delete(`${url}/${id}`).then(corpo),
        guardar(id, registo) {
          return id ? this.atualizar(id, registo) : this.criar(registo);
        }
      };
    }

    return {
      categorias: recurso('categorias'),
      marcas: recurso('marcas'),
      fornecedores: recurso('fornecedores'),
      produtos: recurso('produtos'),
      clientes: recurso('clientes'),
      encomendas: {
        ...recurso('encomendas'),
        // A rota PUT das encomendas lê só estes dois campos e aceita observações vazias.
        atualizar: (id, { estado, observacoes }) =>
          $http.put(`${API_URL}/encomendas/${id}`, { estado, observacoes: observacoes || '' })
            .then(resposta => resposta.data)
      }
    };
  }]);

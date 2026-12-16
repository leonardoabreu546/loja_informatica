// Elimina um registo depois de confirmar. Devolve uma promessa com true se foi eliminado.
// opcoes: recurso, id, nome, nota (texto extra na pergunta) e
// usadoEm { recurso, filtro, texto } para não deixar referências partidas noutra coleção.
angular.module('lojaInformatica')
  .factory('eliminarRegisto', ['$q', 'avisos', 'confirmar', function ($q, avisos, confirmar) {
    return function ({ recurso, id, nome, nota, usadoEm }) {
      const contarUsos = usadoEm
        ? usadoEm.recurso.listar({ ...usadoEm.filtro, limit: 1 }).then(resposta => resposta.total)
        : $q.resolve(0);

      return contarUsos
        .then(usos => {
          if (usos > 0) {
            avisos.erro(`Não é possível eliminar "${nome}" porque tem ${usadoEm.texto}: ${usos}.`);
            return false;
          }
          return confirmar(`Eliminar "${nome}"? ${nota || 'Esta ação não pode ser anulada.'}`);
        })
        .then(confirmado => {
          if (!confirmado) return false;
          return recurso.eliminar(id).then(() => {
            avisos.sucesso(`Eliminado: ${nome}.`);
            return true;
          });
        })
        .catch(erro => {
          avisos.erro(erro);
          return false;
        });
    };
  }]);

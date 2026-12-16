angular.module('lojaInformatica')
  .controller('InicioController', ['$q', 'api', 'avisos', 'STOCK_REDUZIDO', function ($q, api, avisos, STOCK_REDUZIDO) {
    const vm = this;

    $q.all({
      produtos: api.produtos.listar({ ativo: true, limit: 1000 }),
      pendentes: api.encomendas.listar({ estado: 'Pendente', limit: 1 }),
      recentes: api.encomendas.listar({ limit: 5 })
    })
      .then(({ produtos, pendentes, recentes }) => {
        vm.stockReduzido = produtos.data
          .filter(produto => produto.stock <= STOCK_REDUZIDO)
          .sort((a, b) => a.stock - b.stock);
        vm.pendentes = pendentes.total;
        vm.recentes = recentes.data;
        vm.carregado = true;
      })
      .catch(erro => avisos.erro(erro));
  }]);

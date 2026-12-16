angular.module('lojaInformatica')
  .controller('AppController', ['$location', '$route', 'avisos', function ($location, $route, avisos) {
    const app = this;

    app.avisos = avisos;
    app.menu = [
      { nome: 'Início', caminho: '/' },
      { nome: 'Encomendas', caminho: '/encomendas' },
      { nome: 'Produtos', caminho: '/produtos' },
      { nome: 'Clientes', caminho: '/clientes' },
      { nome: 'Categorias', caminho: '/categorias' },
      { nome: 'Marcas', caminho: '/marcas' },
      { nome: 'Fornecedores', caminho: '/fornecedores' }
    ];

    app.estaAtivo = caminho => caminho === '/'
      ? $location.path() === '/'
      : $location.path().startsWith(caminho);

    app.titulo = () => ($route.current && $route.current.titulo) || 'Início';
  }]);

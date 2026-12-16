angular.module('lojaInformatica', ['ngRoute', 'ngMessages'])
  .config(['$routeProvider', function ($routeProvider) {
    // Cada coleção tem três rotas: lista, criação e edição.
    function rotasCrud(caminho, controlador, titulos) {
      const formulario = {
        templateUrl: `views/${caminho}-form.html`,
        controller: `${controlador}FormController`,
        controllerAs: 'vm'
      };

      $routeProvider
        .when(`/${caminho}`, {
          templateUrl: `views/${caminho}-lista.html`,
          controller: `${controlador}ListaController`,
          controllerAs: 'vm',
          titulo: titulos.lista
        })
        .when(`/${caminho}/criar`, { ...formulario, titulo: titulos.criar })
        .when(`/${caminho}/:id`, { ...formulario, titulo: titulos.editar });
    }

    $routeProvider.when('/', {
      templateUrl: 'views/inicio.html',
      controller: 'InicioController',
      controllerAs: 'vm',
      titulo: 'Início'
    });

    rotasCrud('produtos', 'Produto', { lista: 'Produtos', criar: 'Criar produto', editar: 'Editar produto' });
    rotasCrud('categorias', 'Categoria', { lista: 'Categorias', criar: 'Criar categoria', editar: 'Editar categoria' });
    rotasCrud('marcas', 'Marca', { lista: 'Marcas', criar: 'Criar marca', editar: 'Editar marca' });
    rotasCrud('fornecedores', 'Fornecedor', { lista: 'Fornecedores', criar: 'Criar fornecedor', editar: 'Editar fornecedor' });
    rotasCrud('clientes', 'Cliente', { lista: 'Clientes', criar: 'Criar cliente', editar: 'Editar cliente' });

    // As encomendas têm um ecrã de edição próprio: a API só permite alterar o estado e as observações.
    $routeProvider
      .when('/encomendas', {
        templateUrl: 'views/encomendas-lista.html',
        controller: 'EncomendaListaController',
        controllerAs: 'vm',
        titulo: 'Encomendas'
      })
      .when('/encomendas/criar', {
        templateUrl: 'views/encomendas-criar.html',
        controller: 'EncomendaCriarController',
        controllerAs: 'vm',
        titulo: 'Criar encomenda'
      })
      .when('/encomendas/:id', {
        templateUrl: 'views/encomendas-editar.html',
        controller: 'EncomendaEditarController',
        controllerAs: 'vm',
        titulo: 'Editar encomenda'
      })
      .otherwise({ redirectTo: '/' });
  }]);

# Loja de Informática - MEAN Stack

Projeto da UC Sistemas Gestores de Bases de Dados II (2026/2027)
Tema: Gestão de Loja de Produtos Informática

## Tecnologias

- **MongoDB** - Base de dados NoSQL
- **Express.js** - API REST
- **AngularJS 1.x** - SPA frontend
- **Node.js** - Runtime
- **Mongoose** - ODM para MongoDB

## Estrutura

```
loja_informatica/
├── backend/
│   ├── models/          Schemas Mongoose (6 coleções)
│   ├── routes/          Endpoints CRUD (6 rotas)
│   ├── scripts/         Seed, agregações e validação nativa
│   ├── server.js        Servidor Express
│   └── package.json
├── frontend/
│   ├── js/              Controllers, serviços, diretivas
│   ├── views/           Templates HTML
│   ├── index.html       Shell da SPA
│   └── package.json
├── .gitignore
└── README.md
```

## Coleções

| Coleção | Descrição |
|---------|-----------|
| `categorias` | Categorias de produtos |
| `marcas` | Marcas dos produtos |
| `fornecedores` | Fornecedores com contacto e morada |
| `produtos` | Artigos informáticos (referência categoria/marca/fornecedor) |
| `clientes` | Clientes com moradas embebidas |
| `encomendas` | Encomendas com itens embebidos |

## Instalação

### Pré-requisitos
- Node.js 18+
- MongoDB 6+ (local ou Atlas)

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed          # popula a base de dados com dados de teste
npm run dev           # servidor em http://localhost:3000
```

### Frontend
```bash
cd frontend
npm install
npm start             # servidor em http://localhost:4200
```

## Scripts úteis

| Comando | Descrição |
|---------|-----------|
| `npm run seed` | Insere dados de teste na BD |
| `npm run aggregations` | Executa 8 pipelines de agregação |
| `node scripts/validacao.js` | Aplica validação nativa do MongoDB |

## API

Os endpoints seguem o padrão REST:
- `GET/POST /api/:colecao`
- `GET/PUT/DELETE /api/:colecao/:id`

Exemplo: `GET http://localhost:3000/api/produtos`

## Entrega

O código e o relatório são entregues na plataforma Moodle em pasta comprimida (zip).
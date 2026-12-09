# ESCOLA SUPERIOR DE TECNOLOGIAS E GESTÃO

**Ano Letivo 2026/2027**

**Curso Técnico Superior Profissional em:** Tecnologias e Programação de Sistemas de Informação  
**Unidade Curricular:** Sistemas Gestores de Bases de Dados II  
**Ano/Semestre:** 2.º Ano / 1.º Semestre  
**Docentes:** Jorge Capela | Pedro Regedor  
**Época:** Normal  
**Data Limite para Entrega:** 10/01/2027

# ENUNCIADO DO PROJETO

O projeto de Sistemas Gestores de Bases de Dados II visa proporcionar aos alunos uma oportunidade para colocar em prática algumas das tecnologias existentes para o desenvolvimento de aplicações centradas em Web, nomeadamente com tecnologias que ofereçam em conjunto um ambiente *full stack*. Para além da componente mais técnica, os objetivos adicionais deste trabalho centram-se no desenvolvimento de competências de trabalho em grupo, investigação e inovação.

## Tema

Em relação ao tema, este é livre e é decidido pelos elementos do grupo, sujeito apenas à aprovação do professor.

**Exemplos de temas:** Gestão de um ginásio, Clínica médica, Loja de produtos Informática, Receitas de culinária, Rent-a-car, Liga de Futebol, Supermercado.

## Grupos

Os grupos serão constituídos obrigatoriamente por 2 elementos. As inscrições formais dos grupos realizam-se numa aula a determinar. É importantíssimo compreender que é muito difícil conseguir realizar um bom trabalho sem que todos os elementos do grupo conheçam bem o seu papel e trabalhem bastante ao longo de todo o processo.

## Objetivos do trabalho

O presente trabalho tem como objetivo aplicar as principais técnicas de modelação de dados, bem como implementar o sistema e/ou aplicação com bases de dados e tecnologias associadas aprendidas nesta unidade curricular. De uma maneira mais detalhada, o projeto consiste no desenho e implementação de um website profissional e interativo com a utilização das tecnologias da MEAN stack. De uma forma geral, é um website com algumas funcionalidades de CMS e que permitirá ao utilizador, criar, alterar e apagar dados da base de dados.

## Entrega

**Entrega do trabalho:**

a. Entregue na plataforma Moodle, com o código e relatório em formato PDF  
   i. Código e relatório em pasta comprimida (zipada).

b. Data limite de entrega: 10 de janeiro de 2027, até às 23h59

**Data da discussão do trabalho:**

- 13 de janeiro de 2027.

## O projeto é dividido em duas partes:

# PARTE 1 (Elaboração de um relatório contendo os pontos abordados)

## Especificação de uma base de dados em MongoDB.

a. Criação de uma base de dados em MongoDB.  
b. Inserção, edição e remoção de registos para o teste da base de dados.  
c. Com esses registos, realização de análise aos dados, utilizando a técnica (pipeline) de agregação.

Como resultado, esta parte do trabalho de avaliação deve apresentar o seguinte:

## 1. Descrição do tema

Descrição do cenário (tema) escolhido, das atividades que têm lugar nesse domínio e, em termos gerais, da forma como uma base de dados pode dar suporte a esses requisitos.

*Dimensão ideal: 1 página.*

## 2. Estrutura da base de dados

Uma estrutura da base de dados correspondente ao tema escolhido, envolvendo uma explicação do objetivo das coleções e campos existentes nesse esquema.

**Nos campos:**

- Descrever as restrições aplicáveis.

  **Por exemplo:**

  “O campo X tem que ser maior que zero”. “O campo Y tem de ser obrigatoriamente do tipo de dados string”. “O campo T tem um valor mínimo de 10 e máximo de 20”. “O campo R tem de ser obrigatório”.

  Nota: no caso do campo `_id` não for gerado pelo sistema como ObjectId, especificar por exemplo, se o campo `_id` é um inteiro ou uma string.

  As decisões não triviais devem ser justificadas.

- Especificar o tipo de valor do campo (como apresentado no diagrama).

Devem ser definidas as relações entre as coleções, seja com documentos embebidos ou com referências. Todas estas decisões têm de ser justificadas, apresentadas as vantagens e desvantagens de utilizar estes modelos não normalizados (documentos embebidos) e normalizados (referências). Nas desvantagens é necessário apresentar soluções para mitigá-las.

### Exemplo do desenho físico

O exemplo apresentado no documento contém as seguintes coleções e documentos:

**Coleção alunos**

| Campo | Tipo de dados |
|---|---|
| _id | ObjectId |
| nome | String |
| apelido | String |
| numero | Int32 |
| passatempos | Array de strings |
| morada | Array de Subdocuments |
| disciplinas_id | Array de ObjectIds |

**Coleção cursos**

| Campo | Tipo de dados |
|---|---|
| _id | ObjectId |
| nome | String |
| diretor | Subdocumento |
| numero_de_cadeiras | Int32 |

**Documento diretor**

| Campo | Tipo de dados |
|---|---|
| nome | String |
| funcao | String |

**Documento morada**

| Campo | Tipo de dados |
|---|---|
| endereco | String |
| cod_postal | String |

**Coleção disciplinas**

| Campo | Tipo de dados |
|---|---|
| _id | ObjectId |
| nome | String |
| regente | String |
| curso_id | ObjectId |
| alunos_id | Array de ObjectIds |

**Regras de representação do desenho físico:**

1. Uma relação de um-para-muitos de documentos embebidos é representada com a cor amarela.
2. Uma relação de um-para-muitos de referência é representada com a cor azul-escura.
3. Uma relação de muitos-para-muitos é representada com a cor verde-escura.
4. Uma relação de um-para-um é representada com a cor laranja.
5. As coleções com a cor castanha.
6. Os documentos com a cor azul-clara.

**Notas:**

1. O desenho tem de ser efetuado com a extensão draw.io Diagrams para o Google Drive.
2. Utilizar como base para o desenho, o diagrama exemplo presente no Moodle.

*Dimensão ideal: 4 a 8 páginas.*

## 3. Esquema de Validação

As restrições definidas no ponto 2, que são possíveis de aplicar utilizando o esquema de validação do MongoDB, têm de ser implementadas nas coleções. Todas as restrições descritas no ponto 2, que não sejam suportadas diretamente pelo MongoDB devem ser indicadas.

*Dimensão ideal: 4 a 6 páginas.*

## 4. Operações CRUD

Instruções necessárias (comandos) para criar as coleções e documentos respetivos na base de dados. Estas instruções incluem as 4 operações do CRUD (Create, Read, Update e Delete). As operações devem ser acompanhadas de uma breve descrição do seu funcionamento. Tem de existir um mínimo de 7 queries por cada operação, à exceção das inserções que devem ser todas colocadas.

*Dimensão ideal: 4 a 6 páginas.*

## 5. Análise de Dados

Implementação de agregações utilizando a framework de pipeline do MongoDB, para obter dados relevantes e que são apropriadas para o tema de aplicação escolhido. As operações devem ser acompanhadas de uma breve descrição do seu funcionamento. Devem também ser implementadas de forma simples e eficiente. Tem de existir um mínimo de 5 queries.

*Dimensão ideal: 2 a 4 páginas.*

# PARTE 2 (Desenvolvimento de uma API e SPA no Webstorm)

## Desenvolvimento de uma aplicação utilizando a MEAN Stack

Tem de conter todas as seguintes características obrigatórias:

- Implementação de uma API, utilizando o ExpressJS.
- As manipulações à base de dados são realizadas no ExpressJS, com o uso do Mongoose.
- Têm de ser implementadas as operações CRUD para todas as coleções do MongoDB.
- Implementação de uma SPA, usando o AngularJS e integração com a API de ExpressJS.

## Entrega final do relatório, código e discussão individual.

O trabalho é alvo de relatório que deve conter todos os elementos indicados no trabalho. O relatório final de projeto (documento PDF com 20 páginas no máximo, sem contabilizar os anexos) tem de ter a seguinte estrutura genérica:

**Índice**

1. Introdução – breve descrição do objetivo do relatório
2. Problema – breve descrição do problema
3. Funcionalidades
4. Solução proposta
   a. Descrição geral da solução
5. Discussão – análise da solução proposta
   a. Vantagens / desvantagens da solução desenvolvida
6. Conclusão e trabalho futuro
7. Referências
8. Anexos

Na aula do dia 13 de janeiro de 2027 serão realizadas discussões individuais aos membros da equipa.

Este projeto tem um parâmetro de avaliação que é obrigatório e tem um peso total de 50% da nota final, com uma nota mínima de 9.5 valores. A discussão individual é obrigatória, também com nota mínima de 9.5 valores.


## FUNCIONALIDADES

Gestão de produtos: criação, consulta, edição e remoção de artigos informáticos (como computadores, componentes e periféricos), com controlo de preços, quantidades em stock e especificações técnicas, bem como pesquisa e filtragem.

Gestão de clientes: registo, consulta, alteração e remoção de dados dos clientes para associação e histórico de compras.

Gestão de encomendas: criação, consulta, atualização e remoção de encomendas associadas a clientes e produtos, com atualização do stock disponível.

Gestão de entidades auxiliares: manutenção das restantes coleções definidas na base de dados (como categorias, marcas ou fornecedores, conforme a modelação do grupo).

Análise de dados e indicadores: visualização de resultados gerados por aggregation pipelines do MongoDB, como produtos mais vendidos, faturação por categoria ou artigos com stock reduzido.

## COLEÇÕES

Com essas **6 coleções** (`produtos`, `categorias`, `marcas`, `fornecedores`, `clientes` e `encomendas`), tens uma estrutura muito sólida e completa para uma loja de venda de produtos informáticos.

Aqui tens uma proposta organizada de campos, tipos de dados e relações (seguindo a lógica de documentos embebidos e referências pedida no enunciado):

### 1. Coleções e campos principais

* **`categorias`**
* `_id` (`ObjectId`)
* `nome` (`String` — obrigatório, único, ex.: *Portáteis*, *Componentes*, *Periféricos*)
* `descricao` (`String`)


* **`marcas`**
* `_id` (`ObjectId`)
* `nome` (`String` — obrigatório, único, ex.: *Asus*, *Kingston*, *Logitech*)
* `pais_origem` (`String`)
* `site_oficial` (`String`)


* **`fornecedores`**
* `_id` (`ObjectId`)
* `nome` (`String` — obrigatório)
* `nif` (`String` ou `Int32` — obrigatório)
* `contacto` (Subdocumento ou documento embebido: `email`, `telefone`)
* `morada` (Subdocumento: `endereco`, `cod_postal`, `cidade`)


* **`produtos`**
* `_id` (`ObjectId`)
* `nome` (`String` — obrigatório)
* `sku` (`String` — obrigatório, código interno único)
* `preco` (`Double` ou `Decimal128` — obrigatório, maior que 0)
* `stock` (`Int32` — obrigatório, maior ou igual a 0)
* `categoria_id` (`ObjectId` — referência a `categorias`)
* `marca_id` (`ObjectId` — referência a `marcas`)
* `fornecedor_id` (`ObjectId` — referência a `fornecedores`)
* `especificacoes` (Subdocumento ou array de subdocumentos: ex. `processador`, `ram`, `armazenamento`, `garantia_meses`)


* **`clientes`**
* `_id` (`ObjectId`)
* `nome` (`String` — obrigatório)
* `email` (`String` — obrigatório)
* `telefone` (`String`)
* `nif` (`String` ou `Int32`)
* `moradas` (Array de subdocumentos: `endereco`, `cod_postal`, `cidade`, `principal`)


* **`encomendas`**
* `_id` (`ObjectId`)
* `cliente_id` (`ObjectId` — referência a `clientes`)
* `data_encomenda` (`Date` — obrigatório)
* `estado` (`String` — ex.: *Pendente*, *Paga*, *Enviada*, *Cancelada*)
* `itens` (Array de subdocumentos: `produto_id` [`ObjectId`], `nome_produto` [`String`], `quantidade` [`Int32`], `preco_unitario` [`Double`])
* `total` (`Double` — obrigatório, maior ou igual a 0)



---

### 2. Sugestão de relações para o desenho no draw.io

Para respeitares as cores do enunciado (coleções a castanho; documentos/subdocumentos a azul-claro; 1:N embebido a amarelo; 1:N referência a azul-escura; N:N a verde-escura; 1:1 a laranja):

* **Relação 1:N por referência (azul-escura):**
* `categorias` -> `produtos` (`categoria_id`)
* `marcas` -> `produtos` (`marca_id`)
* `fornecedores` -> `produtos` (`fornecedor_id`)
* `clientes` -> `encomendas` (`cliente_id`)


* **Relação 1:N com documentos embebidos (amarela):**
* `clientes` -> `moradas` (array de subdocumentos)
* `fornecedores` -> `morada` (ou `contacto` como subdocumento/1:1 a laranja, se separares o documento)
* `encomendas` -> `itens` (array de subdocumentos, guardando o preço no momento da compra para evitar que alterações futuras no preço do produto alterem encomendas antigas)



*(Nota: se quiseres ter também uma relação **N:N a verde-escura** no diagrama, podes representar a associação entre `encomendas` e `produtos` através dos itens da encomenda ou de uma relação explícita entre ambos).*

Queres que avancemos para justificar as decisões de **referências vs. documentos embebidos** (vantagens, desvantagens e mitigação) ou para começar o **esquema de validação** do MongoDB?
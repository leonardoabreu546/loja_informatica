// ============================================================================
// OPERAÇÕES CRUD NO MONGOSH - LOJA DE INFORMÁTICA
// Execute com: mongosh < scripts/crud-mongosh.js
// Base de dados: loja_informatica
// ============================================================================

use loja_informatica;

// ----------------------------------------------------------------------------
// CREATE - Inserir documentos (mínimo 7 queries)
// ----------------------------------------------------------------------------

// 1. Inserir uma categoria
db.categorias.insertOne({
  nome: "Portáteis",
  descricao: "Computadores portáteis e acessórios",
  ativa: true
});

// 2. Inserir uma marca
db.marcas.insertOne({
  nome: "Asus",
  paisOrigem: "Taiwan",
  siteOficial: "https://asus.com"
});

// 3. Inserir um fornecedor
db.fornecedores.insertOne({
  nome: "TechSupply Portugal",
  nif: "123456789",
  contacto: { email: "vendas@techsupply.pt", telefone: "219876543" },
  morada: { endereco: "Rua da Tecnologia 10", codPostal: "1000-001", cidade: "Lisboa" }
});

// 4. Inserir um produto (referencia categoria, marca e fornecedor)
db.produtos.insertOne({
  nome: "Portátil Gaming ASUS ROG Strix G15",
  sku: "ASUS-ROG-G15-001",
  preco: 1299.99,
  stock: 10,
  categoria: ObjectId("000000000000000000000001"),
  marca: ObjectId("000000000000000000000002"),
  fornecedor: ObjectId("000000000000000000000003"),
  especificacoes: { processador: "AMD Ryzen 7", ram: "16GB DDR5", armazenamento: "1TB SSD NVMe", garantiaMeses: 24 },
  ativo: true
});

// 5. Inserir um cliente (moradas embebidas)
db.clientes.insertOne({
  nome: "João Silva",
  email: "joao.silva@email.com",
  telefone: "912345678",
  nif: "111222333",
  moradas: [
    { endereco: "Rua das Flores 123", codPostal: "4000-123", cidade: "Porto", principal: true },
    { endereco: "Avenida da Boavista 456", codPostal: "4100-456", cidade: "Porto", principal: false }
  ],
  ativo: true
});

// 6. Inserir uma encomenda (itens embebidos com snapshot do produto)
db.encomendas.insertOne({
  cliente: ObjectId("000000000000000000000006"),
  dataEncomenda: new Date("2024-01-15"),
  estado: "Pendente",
  itens: [
    { produto: ObjectId("000000000000000000000004"), nomeProduto: "Portátil Gaming ASUS ROG Strix G15", quantidade: 1, precoUnitario: 1299.99 }
  ],
  total: 1299.99,
  observacoes: "Entrega em horário comercial"
});

// 7. Inserir outra categoria
db.categorias.insertOne({
  nome: "Componentes",
  descricao: "Componentes de hardware para PC",
  ativa: true
});

// ----------------------------------------------------------------------------
// READ - Ler documentos (mínimo 7 queries)
// ----------------------------------------------------------------------------

// 1. Listar todas as categorias activas
db.categorias.find({ ativa: true }).sort({ nome: 1 }).toArray();

// 2. Buscar produto por SKU
db.produtos.findOne({ sku: "ASUS-ROG-G15-001" });

// 3. Listar produtos com stock baixo (menor que 10)
db.produtos.find({ ativo: true, stock: { $lt: 10 } }).toArray();

// 4. Buscar cliente por email
db.clientes.findOne({ email: "joao.silva@email.com" });

// 5. Listar encomendas de um cliente
db.encomendas.find({ cliente: ObjectId("000000000000000000000006") }).sort({ dataEncomenda: -1 }).toArray();

// 6. Contar total de produtos
db.produtos.countDocuments({});

// 7. Listar marcas ordenadas por nome
db.marcas.find().sort({ nome: 1 }).toArray();

// ----------------------------------------------------------------------------
// UPDATE - Actualizar documentos (mínimo 7 queries)
// ----------------------------------------------------------------------------

// 1. Actualizar stock de um produto
db.produtos.updateOne({ sku: "ASUS-ROG-G15-001" }, { $set: { stock: 9 } });

// 2. Actualizar estado de uma encomenda
db.encomendas.updateOne(
  { cliente: ObjectId("000000000000000000000006") },
  { $set: { estado: "Enviada", dataEntrega: new Date("2024-01-18") } }
);

// 3. Actualizar telefone de um cliente
db.clientes.updateOne({ email: "joao.silva@email.com" }, { $set: { telefone: "911111111" } });

// 4. Actualizar descrição de uma categoria
db.categorias.updateOne({ nome: "Portáteis" }, { $set: { descricao: "Computadores portáteis, gaming e acessórios" } });

// 5. Adicionar uma nova morada a um cliente (push no array embebido)
db.clientes.updateOne(
  { email: "joao.silva@email.com" },
  { $push: { moradas: { endereco: "Rua Nova 1", codPostal: "4200-001", cidade: "Porto", principal: false } } }
);

// 6. Actualizar preço de um produto
db.produtos.updateOne({ sku: "ASUS-ROG-G15-001" }, { $set: { preco: 1199.99 } });

// 7. Desactivar um produto (soft delete)
db.produtos.updateOne({ sku: "ASUS-ROG-G15-001" }, { $set: { ativo: false } });

// ----------------------------------------------------------------------------
// DELETE - Eliminar documentos (mínimo 7 queries)
// ----------------------------------------------------------------------------

// 1. Eliminar uma categoria pelo nome
db.categorias.deleteOne({ nome: "Componentes" });

// 2. Eliminar um fornecedor pelo NIF
db.fornecedores.deleteOne({ nif: "123456789" });

// 3. Eliminar um cliente pelo email
db.clientes.deleteOne({ email: "joao.silva@email.com" });

// 4. Eliminar um produto pelo SKU
db.produtos.deleteOne({ sku: "ASUS-ROG-G15-001" });

// 5. Eliminar uma encomenda pelo estado Pendente (primeira encontrada)
db.encomendas.deleteOne({ estado: "Pendente" });

// 6. Eliminar todas as marcas de um país específico
db.marcas.deleteMany({ paisOrigem: "Taiwan" });

// 7. Eliminar produtos sem stock e inactivos
db.produtos.deleteMany({ ativo: false, stock: 0 });

// ============================================================================
// FIM
// ============================================================================
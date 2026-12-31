require('dotenv').config();
const { MongoClient, ObjectId } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/loja_informatica';

async function main() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log('Conectado ao MongoDB\n');

    const db = client.db('loja_informatica');

    // ------------------------------------------------------------
    // 1. BUSCAR IDs REAIS EXISTENTES
    // ------------------------------------------------------------
    const categoria = await db.collection('categorias').findOne({}, { projection: { _id: 1, nome: 1 } });
    const marca = await db.collection('marcas').findOne({}, { projection: { _id: 1, nome: 1 } });
    const fornecedor = await db.collection('fornecedores').findOne({}, { projection: { _id: 1, nome: 1 } });
    const produto = await db.collection('produtos').findOne({}, { projection: { _id: 1, nome: 1, sku: 1 } });
    const cliente = await db.collection('clientes').findOne({}, { projection: { _id: 1, nome: 1 } });

    if (!categoria || !marca || !fornecedor || !produto || !cliente) {
      console.log('❌ Falta dados na base de dados. Executa primeiro: npm run seed');
      process.exit(1);
    }

    console.log('IDs encontrados:');
    console.log('  categoria:', categoria._id);
    console.log('  marca:', marca._id);
    console.log('  fornecedor:', fornecedor._id);
    console.log('  produto:', produto._id, produto.sku);
    console.log('  cliente:', cliente._id);
    console.log('');

    // ------------------------------------------------------------
    // CREATE - 7 queries
    // ------------------------------------------------------------
    console.log('=== CREATE ===');

    // C1: Inserir nova categoria
    const c1 = await db.collection('categorias').insertOne({
      nome: 'Teste CRUD Categoria',
      descricao: 'Categoria criada via script CRUD',
      ativa: true
    });
    console.log('C1 - Categoria criada:', c1.insertedId);

    // C2: Inserir nova marca
    const c2 = await db.collection('marcas').insertOne({
      nome: 'Marca Teste CRUD',
      paisOrigem: 'Portugal',
      siteOficial: 'https://exemplo.pt'
    });
    console.log('C2 - Marca criada:', c2.insertedId);

    // C3: Inserir novo fornecedor
    const c3 = await db.collection('fornecedores').insertOne({
      nome: 'Fornecedor Teste CRUD',
      nif: '999888777',
      contacto: { email: 'teste@crud.pt', telefone: '912345678' },
      morada: { endereco: 'Rua Teste 1', codPostal: '1000-001', cidade: 'Lisboa' }
    });
    console.log('C3 - Fornecedor criado:', c3.insertedId);

    // C4: Inserir novo produto
    const c4 = await db.collection('produtos').insertOne({
      nome: 'Produto Teste CRUD',
      sku: 'CRUD-001',
      preco: 49.99,
      stock: 10,
      categoria: categoria._id,
      marca: marca._id,
      fornecedor: fornecedor._id,
      especificacoes: { processador: 'Test', ram: '8GB', armazenamento: '256GB', garantiaMeses: 12 },
      ativo: true
    });
    console.log('C4 - Produto criado:', c4.insertedId);

    // C5: Inserir novo cliente
    const c5 = await db.collection('clientes').insertOne({
      nome: 'Cliente Teste CRUD',
      email: 'cliente.crud@email.com',
      telefone: '912345678',
      nif: '111222333',
      moradas: [{ endereco: 'Rua Teste 2', codPostal: '4000-001', cidade: 'Porto', principal: true }],
      ativo: true
    });
    console.log('C5 - Cliente criado:', c5.insertedId);

    // C6: Inserir nova encomenda
    const c6 = await db.collection('encomendas').insertOne({
      cliente: cliente._id,
      dataEncomenda: new Date(),
      estado: 'Pendente',
      itens: [{ produto: produto._id, nomeProduto: produto.nome, quantidade: 2, precoUnitario: produto.preco }],
      total: produto.preco * 2,
      observacoes: 'Encomenda de teste CRUD'
    });
    console.log('C6 - Encomenda criada:', c6.insertedId);

    // C7: Inserir segunda categoria
    const c7 = await db.collection('categorias').insertOne({
      nome: 'Outra Categoria CRUD',
      descricao: 'Mais uma categoria de teste',
      ativa: false
    });
    console.log('C7 - Categoria criada:', c7.insertedId);

    // ------------------------------------------------------------
    // READ - 7 queries
    // ------------------------------------------------------------
    console.log('\n=== READ ===');

    // R1: Listar todas as categorias
    const r1 = await db.collection('categorias').find().toArray();
    console.log('R1 - Categorias:', r1.length, 'encontradas');

    // R2: Buscar produto por SKU
    const r2 = await db.collection('produtos').findOne({ sku: 'CRUD-001' });
    console.log('R2 - Produto por SKU:', r2 ? r2.nome : 'não encontrado');

    // R3: Buscar cliente por email
    const r3 = await db.collection('clientes').findOne({ email: 'cliente.crud@email.com' });
    console.log('R3 - Cliente por email:', r3 ? r3.nome : 'não encontrado');

    // R4: Listar produtos activos
    const r4 = await db.collection('produtos').find({ ativo: true }).toArray();
    console.log('R4 - Produtos activos:', r4.length);

    // R5: Listar encomendas de um cliente
    const r5 = await db.collection('encomendas').find({ cliente: cliente._id }).toArray();
    console.log('R5 - Encomendas do cliente:', r5.length);

    // R6: Contar fornecedores
    const r6 = await db.collection('fornecedores').countDocuments({});
    console.log('R6 - Total fornecedores:', r6);

    // R7: Buscar marca por nome
    const r7 = await db.collection('marcas').findOne({ nome: 'Marca Teste CRUD' });
    console.log('R7 - Marca por nome:', r7 ? r7.nome : 'não encontrada');

    // ------------------------------------------------------------
    // UPDATE - 7 queries
    // ------------------------------------------------------------
    console.log('\n=== UPDATE ===');

    // U1: Alterar stock do produto
    const u1 = await db.collection('produtos').updateOne(
      { _id: produto._id },
      { $set: { stock: 20 } }
    );
    console.log('U1 - Stock alterado:', u1.modifiedCount, 'documento(s)');

    // U2: Alterar estado da encomenda
    const u2 = await db.collection('encomendas').updateOne(
      { _id: c6.insertedId },
      { $set: { estado: 'Enviada' } }
    );
    console.log('U2 - Estado alterado:', u2.modifiedCount, 'documento(s)');

    // U3: Alterar telefone do cliente
    const u3 = await db.collection('clientes').updateOne(
      { _id: cliente._id },
      { $set: { telefone: '999999999' } }
    );
    console.log('U3 - Telefone alterado:', u3.modifiedCount, 'documento(s)');

    // U4: Alterar descrição da categoria
    const u4 = await db.collection('categorias').updateOne(
      { _id: categoria._id },
      { $set: { descricao: 'Categoria actualizada via CRUD' } }
    );
    console.log('U4 - Descrição alterada:', u4.modifiedCount, 'documento(s)');

    // U5: Adicionar morada ao cliente (push no array embebido)
    const u5 = await db.collection('clientes').updateOne(
      { _id: cliente._id },
      { $push: { moradas: { endereco: 'Rua Nova', codPostal: '2000-001', cidade: 'Coimbra', principal: false } } }
    );
    console.log('U5 - Morada adicionada:', u5.modifiedCount, 'documento(s)');

    // U6: Alterar preço do produto
    const u6 = await db.collection('produtos').updateOne(
      { _id: c4.insertedId },
      { $set: { preco: 59.99 } }
    );
    console.log('U6 - Preço alterado:', u6.modifiedCount, 'documento(s)');

    // U7: Desactivar produto (soft delete)
    const u7 = await db.collection('produtos').updateOne(
      { _id: produto._id },
      { $set: { ativo: false } }
    );
    console.log('U7 - Produto desactivado:', u7.modifiedCount, 'documento(s)');

    // ------------------------------------------------------------
    // DELETE - 7 queries
    // ------------------------------------------------------------
    console.log('\n=== DELETE ===');

    // D1: Eliminar categoria de teste
    const d1 = await db.collection('categorias').deleteOne({ _id: c7.insertedId });
    console.log('D1 - Categoria eliminada:', d1.deletedCount, 'documento(s)');

    // D2: Eliminar marca de teste
    const d2 = await db.collection('marcas').deleteOne({ _id: c2.insertedId });
    console.log('D2 - Marca eliminada:', d2.deletedCount, 'documento(s)');

    // D3: Eliminar fornecedor de teste
    const d3 = await db.collection('fornecedores').deleteOne({ _id: c3.insertedId });
    console.log('D3 - Fornecedor eliminado:', d3.deletedCount, 'documento(s)');

    // D4: Eliminar produto de teste
    const d4 = await db.collection('produtos').deleteOne({ _id: c4.insertedId });
    console.log('D4 - Produto eliminado:', d4.deletedCount, 'documento(s)');

    // D5: Eliminar cliente de teste
    const d5 = await db.collection('clientes').deleteOne({ _id: c5.insertedId });
    console.log('D5 - Cliente eliminado:', d5.deletedCount, 'documento(s)');

    // D6: Eliminar encomenda de teste
    const d6 = await db.collection('encomendas').deleteOne({ _id: c6.insertedId });
    console.log('D6 - Encomenda eliminada:', d6.deletedCount, 'documento(s)');

    // D7: Eliminar categoria de teste C1
    const d7 = await db.collection('categorias').deleteOne({ _id: c1.insertedId });
    console.log('D7 - Categoria eliminada:', d7.deletedCount, 'documento(s)');

    console.log('\n✅ Todas as operações CRUD executadas com sucesso!');
  } catch (err) {
    console.error('❌ Erro:', err);
  } finally {
    await client.close();
    process.exit(0);
  }
}

main();
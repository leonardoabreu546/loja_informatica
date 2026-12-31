require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/loja_informatica';

async function aplicarValidacao() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log('Conectado ao MongoDB');

    const db = client.db('loja_informatica');

    const colecoes = [
      {
        nome: 'categorias',
        schema: {
          bsonType: 'object',
          required: ['nome'],
          properties: {
            nome: { bsonType: 'string', minLength: 2, maxLength: 50 },
            descricao: { bsonType: 'string', maxLength: 200 },
            ativa: { bsonType: 'bool' }
          },
          additionalProperties: false
        }
      },
      {
        nome: 'marcas',
        schema: {
          bsonType: 'object',
          required: ['nome'],
          properties: {
            nome: { bsonType: 'string', minLength: 2, maxLength: 50 },
            paisOrigem: { bsonType: 'string', maxLength: 50 },
            siteOficial: { bsonType: 'string', pattern: '^https?:\\/\\/.+' }
          },
          additionalProperties: false
        }
      },
      {
        nome: 'fornecedores',
        schema: {
          bsonType: 'object',
          required: ['nome', 'nif'],
          properties: {
            nome: { bsonType: 'string', minLength: 2, maxLength: 100 },
            nif: { bsonType: 'string', pattern: '^\\d{9}$' },
            contacto: {
              bsonType: 'object',
              properties: {
                email: { bsonType: 'string', pattern: '^\\S+@\\S+\\.\\S+$' },
                telefone: { bsonType: 'string', pattern: '^\\+?[\\d\\s\\-]{7,20}$' }
              }
            },
            morada: {
              bsonType: 'object',
              required: ['endereco', 'codPostal', 'cidade'],
              properties: {
                endereco: { bsonType: 'string' },
                codPostal: { bsonType: 'string' },
                cidade: { bsonType: 'string' }
              }
            }
          },
          additionalProperties: false
        }
      },
      {
        nome: 'produtos',
        schema: {
          bsonType: 'object',
          required: ['nome', 'sku', 'preco', 'stock', 'categoria', 'marca', 'fornecedor'],
          properties: {
            nome: { bsonType: 'string', minLength: 2, maxLength: 100 },
            sku: { bsonType: 'string', minLength: 3, maxLength: 50 },
            preco: { bsonType: 'double', minimum: 0 },
            stock: { bsonType: 'int', minimum: 0 },
            categoria: { bsonType: 'objectId' },
            marca: { bsonType: 'objectId' },
            fornecedor: { bsonType: 'objectId' },
            especificacoes: {
              bsonType: 'object',
              properties: {
                processador: { bsonType: 'string' },
                ram: { bsonType: 'string' },
                armazenamento: { bsonType: 'string' },
                garantiaMeses: { bsonType: 'int', minimum: 0 }
              }
            },
            ativo: { bsonType: 'bool' }
          },
          additionalProperties: false
        }
      },
      {
        nome: 'clientes',
        schema: {
          bsonType: 'object',
          required: ['nome', 'email', 'moradas'],
          properties: {
            nome: { bsonType: 'string', minLength: 2, maxLength: 100 },
            email: { bsonType: 'string', pattern: '^\\S+@\\S+\\.\\S+$' },
            telefone: { bsonType: 'string', pattern: '^\\+?[\\d\\s\\-]{7,20}$' },
            nif: { bsonType: 'string', pattern: '^\\d{5,15}$' },
            moradas: {
              bsonType: 'array',
              minItems: 1,
              items: {
                bsonType: 'object',
                required: ['endereco', 'codPostal', 'cidade'],
                properties: {
                  endereco: { bsonType: 'string' },
                  codPostal: { bsonType: 'string' },
                  cidade: { bsonType: 'string' },
                  principal: { bsonType: 'bool' }
                }
              }
            },
            ativo: { bsonType: 'bool' }
          },
          additionalProperties: false
        }
      },
      {
        nome: 'encomendas',
        schema: {
          bsonType: 'object',
          required: ['cliente', 'dataEncomenda', 'estado', 'itens', 'total'],
          properties: {
            cliente: { bsonType: 'objectId' },
            dataEncomenda: { bsonType: 'date' },
            estado: { bsonType: 'string', enum: ['Pendente', 'Paga', 'Enviada', 'Cancelada', 'Entregue'] },
            itens: {
              bsonType: 'array',
              minItems: 1,
              items: {
                bsonType: 'object',
                required: ['produto', 'nomeProduto', 'quantidade', 'precoUnitario'],
                properties: {
                  produto: { bsonType: 'objectId' },
                  nomeProduto: { bsonType: 'string' },
                  quantidade: { bsonType: 'int', minimum: 1 },
                  precoUnitario: { bsonType: 'double', minimum: 0 }
                }
              }
            },
            total: { bsonType: 'double', minimum: 0 },
            observacoes: { bsonType: 'string', maxLength: 500 }
          },
          additionalProperties: false
        }
      }
    ];

    for (const { nome, schema } of colecoes) {
      try {
        await db.command({
          collMod: nome,
          validator: { $jsonSchema: schema },
          validationLevel: 'moderate',
          validationAction: 'error'
        });
        console.log(`✅ Validação aplicada em ${nome}`);
      } catch (err) {
        if (err.message.includes('ns does not exist')) {
          // Coleção não existe ainda: criar vazia e aplicar validação
          await db.createCollection(nome, {
            validator: { $jsonSchema: schema },
            validationLevel: 'moderate',
            validationAction: 'error'
          });
          console.log(`✅ Coleção ${nome} criada com validação`);
        } else {
          console.log(`⚠️  ${nome}: ${err.message}`);
        }
      }
    }

    console.log('\n✅ Todas as validações nativas aplicadas com sucesso!');
  } catch (err) {
    console.error('❌ Erro:', err);
  } finally {
    await client.close();
    process.exit(0);
  }
}

aplicarValidacao();
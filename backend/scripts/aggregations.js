require('dotenv').config();
const mongoose = require('mongoose');
const Produto = require('../models/Produto');
const Cliente = require('../models/Cliente');
const Encomenda = require('../models/Encomenda');
const Categoria = require('../models/Categoria');
const Marca = require('../models/Marca');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/loja_informatica';

async function runAggregations() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Conectado ao MongoDB\n');

    console.log('='.repeat(60));
    console.log('AGREGAÇÕES - LOJA DE INFORMÁTICA');
    console.log('='.repeat(60));

    // ------------------------------------------------------------
    // 1. Faturação total por categoria
    // ------------------------------------------------------------
    console.log('\n📊 1. FATURAÇÃO TOTAL POR CATEGORIA');
    console.log('-'.repeat(40));
    const fatPorCategoria = await Encomenda.aggregate([
      { $match: { estado: { $nin: ['Cancelada'] } } },
      { $unwind: '$itens' },
      {
        $lookup: {
          from: 'produtos',
          localField: 'itens.produto',
          foreignField: '_id',
          as: 'produto'
        }
      },
      { $unwind: '$produto' },
      {
        $lookup: {
          from: 'categorias',
          localField: 'produto.categoria',
          foreignField: '_id',
          as: 'categoria'
        }
      },
      { $unwind: '$categoria' },
      {
        $group: {
          _id: '$categoria.nome',
          totalFaturado: { $sum: { $multiply: ['$itens.precoUnitario', '$itens.quantidade'] } },
          qtdVendida: { $sum: '$itens.quantidade' },
          numEncomendas: { $addToSet: '$_id' }
        }
      },
      {
        $project: {
          _id: 0,
          categoria: '$_id',
          totalFaturado: { $round: ['$totalFaturado', 2] },
          qtdVendida: 1,
          numEncomendas: { $size: '$numEncomendas' }
        }
      },
      { $sort: { totalFaturado: -1 } }
    ]);
    console.table(fatPorCategoria);

    // ------------------------------------------------------------
    // 2. Top 5 produtos mais vendidos (quantidade e receita)
    // ------------------------------------------------------------
    console.log('\n🏆 2. TOP 5 PRODUTOS MAIS VENDIDOS');
    console.log('-'.repeat(40));
    const topProdutos = await Encomenda.aggregate([
      { $match: { estado: { $nin: ['Cancelada'] } } },
      { $unwind: '$itens' },
      {
        $group: {
          _id: '$itens.produto',
          totalQtd: { $sum: '$itens.quantidade' },
          totalReceita: { $sum: { $multiply: ['$itens.precoUnitario', '$itens.quantidade'] } }
        }
      },
      { $sort: { totalQtd: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'produtos',
          localField: '_id',
          foreignField: '_id',
          as: 'produto'
        }
      },
      { $unwind: '$produto' },
      {
        $project: {
          _id: 0,
          produto: '$produto.nome',
          sku: '$produto.sku',
          marca: '$produto.marca',
          qtdVendida: '$totalQtd',
          receita: { $round: ['$totalReceita', 2] }
        }
      }
    ]);
    console.table(topProdutos);

    // ------------------------------------------------------------
    // 3. Clientes com maior volume de compras
    // ------------------------------------------------------------
    console.log('\n👥 3. TOP 5 CLIENTES POR VOLUME DE COMPRAS');
    console.log('-'.repeat(40));
    const topClientes = await Encomenda.aggregate([
      { $match: { estado: { $nin: ['Cancelada'] } } },
      {
        $group: {
          _id: '$cliente',
          totalGasto: { $sum: '$total' },
          numEncomendas: { $sum: 1 },
          ticketMedio: { $avg: '$total' },
          ultimaEncomenda: { $max: '$dataEncomenda' }
        }
      },
      { $sort: { totalGasto: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'clientes',
          localField: '_id',
          foreignField: '_id',
          as: 'cliente'
        }
      },
      { $unwind: '$cliente' },
      {
        $project: {
          _id: 0,
          cliente: '$cliente.nome',
          email: '$cliente.email',
          totalGasto: { $round: ['$totalGasto', 2] },
          numEncomendas: 1,
          ticketMedio: { $round: ['$ticketMedio', 2] },
          ultimaEncomenda: { $dateToString: { format: '%Y-%m-%d', date: '$ultimaEncomenda' } }
        }
      }
    ]);
    console.table(topClientes);

    // ------------------------------------------------------------
    // 4. Produtos com stock reduzido (≤ 10 unidades)
    // ------------------------------------------------------------
    console.log('\n⚠️  4. PRODUTOS COM STOCK REDUZIDO (≤ 10)');
    console.log('-'.repeat(40));
    const stockBaixo = await Produto.aggregate([
      { $match: { ativo: true, stock: { $lte: 10 } } },
      {
        $lookup: {
          from: 'categorias',
          localField: 'categoria',
          foreignField: '_id',
          as: 'categoria'
        }
      },
      { $unwind: '$categoria' },
      {
        $lookup: {
          from: 'marcas',
          localField: 'marca',
          foreignField: '_id',
          as: 'marca'
        }
      },
      { $unwind: '$marca' },
      {
        $project: {
          _id: 0,
          produto: '$nome',
          sku: '$sku',
          categoria: '$categoria.nome',
          marca: '$marca.nome',
          stock: 1,
          preco: 1,
          status: {
            $cond: [
              { $lte: ['$stock', 5] },
              'CRÍTICO',
              { $cond: [{ $lte: ['$stock', 10] }, 'BAIXO', 'OK'] }
            ]
          }
        }
      },
      { $sort: { stock: 1 } }
    ]);
    console.table(stockBaixo);

    // ------------------------------------------------------------
    // 5. Faturação mensal (últimos 12 meses)
    // ------------------------------------------------------------
    console.log('\n📅 5. FATURAÇÃO MENSAL (ÚLTIMOS 12 MESES)');
    console.log('-'.repeat(40));
    const fatMensal = await Encomenda.aggregate([
      {
        $match: {
          estado: { $nin: ['Cancelada'] },
          dataEncomenda: {
            $gte: new Date(new Date().setFullYear(new Date().getFullYear() - 1))
          }
        }
      },
      {
        $group: {
          _id: {
            ano: { $year: '$dataEncomenda' },
            mes: { $month: '$dataEncomenda' }
          },
          totalFaturado: { $sum: '$total' },
          numEncomendas: { $sum: 1 },
          ticketMedio: { $avg: '$total' }
        }
      },
      { $sort: { '_id.ano': 1, '_id.mes': 1 } },
      {
        $project: {
          _id: 0,
          mes: {
            $concat: [
              { $toString: '$_id.mes' },
              '/',
              { $toString: '$_id.ano' }
            ]
          },
          totalFaturado: { $round: ['$totalFaturado', 2] },
          numEncomendas: 1,
          ticketMedio: { $round: ['$ticketMedio', 2] }
        }
      }
    ]);
    console.table(fatMensal);

    // ------------------------------------------------------------
    // 6. Produtos nunca vendidos (stock parado)
    // ------------------------------------------------------------
    console.log('\n📦 6. PRODUTOS NUNCA VENDIDOS (STOCK PARADO)');
    console.log('-'.repeat(40));
    const nuncaVendidos = await Produto.aggregate([
      {
        $lookup: {
          from: 'encomendas',
          localField: '_id',
          foreignField: 'itens.produto',
          as: 'encomendas'
        }
      },
      { $match: { encomendas: { $size: 0 }, ativo: true } },
      {
        $lookup: {
          from: 'categorias',
          localField: 'categoria',
          foreignField: '_id',
          as: 'categoria'
        }
      },
      { $unwind: '$categoria' },
      {
        $lookup: {
          from: 'marcas',
          localField: 'marca',
          foreignField: '_id',
          as: 'marca'
        }
      },
      { $unwind: '$marca' },
      {
        $project: {
          _id: 0,
          produto: '$nome',
          sku: '$sku',
          categoria: '$categoria.nome',
          marca: '$marca.nome',
          stock: 1,
          preco: 1,
          valorStockParado: { $round: [{ $multiply: ['$preco', '$stock'] }, 2] }
        }
      },
      { $sort: { valorStockParado: -1 } }
    ]);
    console.table(nuncaVendidos);

    // ------------------------------------------------------------
    // 7. Ticket médio por estado de encomenda
    // ------------------------------------------------------------
    console.log('\n💰 7. TICKET MÉDIO POR ESTADO DE ENCOMENDA');
    console.log('-'.repeat(40));
    const ticketPorEstado = await Encomenda.aggregate([
      { $match: { estado: { $nin: ['Cancelada'] } } },
      {
        $group: {
          _id: '$estado',
          ticketMedio: { $avg: '$total' },
          totalFaturado: { $sum: '$total' },
          numEncomendas: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          estado: '$_id',
          ticketMedio: { $round: ['$ticketMedio', 2] },
          totalFaturado: { $round: ['$totalFaturado', 2] },
          numEncomendas: 1
        }
      },
      { $sort: { ticketMedio: -1 } }
    ]);
    console.table(ticketPorEstado);

    // ------------------------------------------------------------
    // 8. Vendas por marca
    // ------------------------------------------------------------
    console.log('\n🏷️  8. VENDAS POR MARCA');
    console.log('-'.repeat(40));
    const vendasPorMarca = await Encomenda.aggregate([
      { $match: { estado: { $nin: ['Cancelada'] } } },
      { $unwind: '$itens' },
      {
        $lookup: {
          from: 'produtos',
          localField: 'itens.produto',
          foreignField: '_id',
          as: 'produto'
        }
      },
      { $unwind: '$produto' },
      {
        $lookup: {
          from: 'marcas',
          localField: 'produto.marca',
          foreignField: '_id',
          as: 'marca'
        }
      },
      { $unwind: '$marca' },
      {
        $group: {
          _id: '$marca.nome',
          totalFaturado: { $sum: { $multiply: ['$itens.precoUnitario', '$itens.quantidade'] } },
          qtdVendida: { $sum: '$itens.quantidade' },
          numProdutosDiferentes: { $addToSet: '$itens.produto' }
        }
      },
      {
        $project: {
          _id: 0,
          marca: '$_id',
          totalFaturado: { $round: ['$totalFaturado', 2] },
          qtdVendida: 1,
          numProdutosDiferentes: { $size: '$numProdutosDiferentes' }
        }
      },
      { $sort: { totalFaturado: -1 } }
    ]);
    console.table(vendasPorMarca);

    console.log('\n' + '='.repeat(60));
    console.log('✅ TODAS AS AGREGAÇÕES EXECUTADAS COM SUCESSO');
    console.log('='.repeat(60));

    process.exit(0);
  } catch (err) {
    console.error('❌ Erro:', err);
    process.exit(1);
  }
}

runAggregations();
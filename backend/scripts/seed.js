require('dotenv').config();
const mongoose = require('mongoose');
const Categoria = require('../models/Categoria');
const Marca = require('../models/Marca');
const Fornecedor = require('../models/Fornecedor');
const Produto = require('../models/Produto');
const Cliente = require('../models/Cliente');
const Encomenda = require('../models/Encomenda');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/loja_informatica';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Conectado ao MongoDB');

    // Limpar coleções
    await Promise.all([
      Categoria.deleteMany({}),
      Marca.deleteMany({}),
      Fornecedor.deleteMany({}),
      Produto.deleteMany({}),
      Cliente.deleteMany({}),
      Encomenda.deleteMany({})
    ]);
    console.log('Coleções limpas');

    // Categorias
    const categorias = await Categoria.insertMany([
      { nome: 'Portáteis', descricao: 'Computadores portáteis e acessórios' },
      { nome: 'Componentes', descricao: 'Componentes de hardware para PC' },
      { nome: 'Periféricos', descricao: 'Ratos, teclados, monitores, etc.' },
      { nome: 'Redes', descricao: 'Equipamento de rede e conectividade' },
      { nome: 'Armazenamento', descricao: 'Discos SSD, HDD, USB, cartões' }
    ]);
    console.log(`${categorias.length} categorias criadas`);

    const [catPortateis, catComponentes, catPerifericos, catRedes, catArmazenamento] = categorias;

    // Marcas
    const marcas = await Marca.insertMany([
      { nome: 'Asus', paisOrigem: 'Taiwan', siteOficial: 'https://asus.com' },
      { nome: 'Kingston', paisOrigem: 'EUA', siteOficial: 'https://kingston.com' },
      { nome: 'Logitech', paisOrigem: 'Suíça', siteOficial: 'https://logitech.com' },
      { nome: 'Samsung', paisOrigem: 'Coreia do Sul', siteOficial: 'https://samsung.com' },
      { nome: 'WD', paisOrigem: 'EUA', siteOficial: 'https://wd.com' },
      { nome: 'TP-Link', paisOrigem: 'China', siteOficial: 'https://tp-link.com' },
      { nome: 'Netgear', paisOrigem: 'EUA', siteOficial: 'https://netgear.com' },
      { nome: 'Keychron', paisOrigem: 'China', siteOficial: 'https://keychron.com' },
      { nome: 'LG', paisOrigem: 'Coreia do Sul', siteOficial: 'https://lg.com' },
      { nome: 'SanDisk', paisOrigem: 'EUA', siteOficial: 'https://sandisk.com' }
    ]);
    console.log(`${marcas.length} marcas criadas`);

    const [marcaAsus, marcaKingston, marcaLogitech, marcaSamsung, marcaWD, marcaTPLink, marcaNetgear, marcaKeychron, marcaLG, marcaSanDisk] = marcas;

    // Fornecedores
    const fornecedores = await Fornecedor.insertMany([
      {
        nome: 'TechSupply Portugal',
        nif: '123456789',
        contacto: { email: 'vendas@techsupply.pt', telefone: '219876543' },
        morada: { endereco: 'Rua da Tecnologia 10', codPostal: '1000-001', cidade: 'Lisboa' }
      },
      {
        nome: 'Hardware Central',
        nif: '987654321',
        contacto: { email: 'compras@hardwarecentral.pt', telefone: '223456789' },
        morada: { endereco: 'Avenida dos Componentes 45', codPostal: '4000-001', cidade: 'Porto' }
      },
      {
        nome: 'Periféricos & Cia',
        nif: '456789123',
        contacto: { email: 'vendas@perifericosecia.pt', telefone: '213456789' },
        morada: { endereco: 'Rua do Rato 7', codPostal: '2700-123', cidade: 'Amadora' }
      }
    ]);
    console.log(`${fornecedores.length} fornecedores criados`);

    const [fornTechSupply, fornHardwareCentral, fornPerifericos] = fornecedores;

    // Produtos
    const produtos = await Produto.insertMany([
      {
        nome: 'Portátil Gaming ASUS ROG Strix G15',
        sku: 'ASUS-ROG-G15-001',
        preco: 1299.99,
        stock: 10,
        categoria: catPortateis._id,
        marca: marcaAsus._id,
        fornecedor: fornTechSupply._id,
        especificacoes: { processador: 'AMD Ryzen 7 6800H', ram: '16GB DDR5', armazenamento: '1TB SSD NVMe', garantiaMeses: 24 }
      },
      {
        nome: 'Portátil ASUS Vivobook 15',
        sku: 'ASUS-VIVO-15-002',
        preco: 599.99,
        stock: 15,
        categoria: catPortateis._id,
        marca: marcaAsus._id,
        fornecedor: fornTechSupply._id,
        especificacoes: { processador: 'Intel Core i5-1235U', ram: '8GB DDR4', armazenamento: '512GB SSD', garantiaMeses: 24 }
      },
      {
        nome: 'SSD Kingston NVMe 2TB',
        sku: 'KING-NVME-2TB-003',
        preco: 149.99,
        stock: 30,
        categoria: catArmazenamento._id,
        marca: marcaKingston._id,
        fornecedor: fornHardwareCentral._id,
        especificacoes: { processador: '', ram: '', armazenamento: '2TB NVMe PCIe 4.0', garantiaMeses: 60 }
      },
      {
        nome: 'SSD Samsung 990 Pro 1TB',
        sku: 'SAM-990PRO-1TB-004',
        preco: 119.99,
        stock: 25,
        categoria: catArmazenamento._id,
        marca: marcaSamsung._id,
        fornecedor: fornHardwareCentral._id,
        especificacoes: { processador: '', ram: '', armazenamento: '1TB NVMe PCIe 4.0', garantiaMeses: 60 }
      },
      {
        nome: 'Rato Gaming Logitech G Pro X Superlight',
        sku: 'LOG-GPROX-005',
        preco: 149.99,
        stock: 20,
        categoria: catPerifericos._id,
        marca: marcaLogitech._id,
        fornecedor: fornPerifericos._id,
        especificacoes: { processador: '', ram: '', armazenamento: '', garantiaMeses: 24 }
      },
      {
        nome: 'Teclado Mecânico Keychron K2',
        sku: 'KEY-K2-006',
        preco: 89.99,
        stock: 18,
        categoria: catPerifericos._id,
        marca: marcaKeychron._id,
        fornecedor: fornPerifericos._id,
        especificacoes: { processador: '', ram: '', armazenamento: '', garantiaMeses: 12 }
      },
      {
        nome: 'Monitor LG UltraGear 27" 144Hz',
        sku: 'LG-27GP-007',
        preco: 279.99,
        stock: 12,
        categoria: catPerifericos._id,
        marca: marcaLG._id,
        fornecedor: fornPerifericos._id,
        especificacoes: { processador: '', ram: '', armazenamento: '', garantiaMeses: 24 }
      },
      {
        nome: 'Router TP-Link Archer AX50 WiFi 6',
        sku: 'TPL-AX50-008',
        preco: 129.99,
        stock: 15,
        categoria: catRedes._id,
        marca: marcaTPLink._id,
        fornecedor: fornTechSupply._id,
        especificacoes: { processador: '', ram: '', armazenamento: '', garantiaMeses: 24 }
      },
      {
        nome: 'Switch Netgear 8 Portas Gigabit',
        sku: 'NET-GS308-009',
        preco: 49.99,
        stock: 22,
        categoria: catRedes._id,
        marca: marcaNetgear._id,
        fornecedor: fornHardwareCentral._id,
        especificacoes: { processador: '', ram: '', armazenamento: '', garantiaMeses: 36 }
      },
      {
        nome: 'HDD Externo WD Elements 4TB',
        sku: 'WD-ELEMENTS-4TB-010',
        preco: 119.99,
        stock: 18,
        categoria: catArmazenamento._id,
        marca: marcaWD._id,
        fornecedor: fornHardwareCentral._id,
        especificacoes: { processador: '', ram: '', armazenamento: '4TB HDD USB 3.0', garantiaMeses: 36 }
      },
      {
        nome: 'Pen Drive SanDisk Ultra 256GB USB-C',
        sku: 'SAND-ULTRA-256-011',
        preco: 24.99,
        stock: 50,
        categoria: catArmazenamento._id,
        marca: marcaSanDisk._id,
        fornecedor: fornTechSupply._id,
        especificacoes: { processador: '', ram: '', armazenamento: '256GB USB 3.1', garantiaMeses: 12 }
      },
      {
        nome: 'RAM Kingston Fury Beast 32GB (2x16GB) DDR5 5600MHz',
        sku: 'KING-FURY-32GB-012',
        preco: 139.99,
        stock: 20,
        categoria: catComponentes._id,
        marca: marcaKingston._id,
        fornecedor: fornHardwareCentral._id,
        especificacoes: { processador: '', ram: '32GB DDR5 5600MHz', armazenamento: '', garantiaMeses: 60 }
      }
    ]);
    console.log(`${produtos.length} produtos criados`);

    // Clientes
    const clientes = await Cliente.insertMany([
      {
        nome: 'João Silva',
        email: 'joao.silva@email.com',
        telefone: '912345678',
        nif: '111222333',
        moradas: [
          { endereco: 'Rua das Flores 123', codPostal: '4000-123', cidade: 'Porto', principal: true },
          { endereco: 'Avenida da Boavista 456', codPostal: '4100-456', cidade: 'Porto', principal: false }
        ]
      },
      {
        nome: 'Maria Santos',
        email: 'maria.santos@email.com',
        telefone: '923456789',
        nif: '222333444',
        moradas: [
          { endereco: 'Rua de São Bento 78', codPostal: '1200-821', cidade: 'Lisboa', principal: true }
        ]
      },
      {
        nome: 'Pedro Costa',
        email: 'pedro.costa@email.com',
        telefone: '934567890',
        nif: '333444555',
        moradas: [
          { endereco: 'Travessa do Carmo 12', codPostal: '4700-123', cidade: 'Braga', principal: true },
          { endereco: 'Rua da Liberdade 34', codPostal: '4710-456', cidade: 'Braga', principal: false }
        ]
      },
      {
        nome: 'Ana Ferreira',
        email: 'ana.ferreira@email.com',
        telefone: '915678901',
        nif: '444555666',
        moradas: [
          { endereco: 'Rua 5 de Outubro 89', codPostal: '3000-123', cidade: 'Coimbra', principal: true }
        ]
      },
      {
        nome: 'Carlos Oliveira',
        email: 'carlos.oliveira@email.com',
        telefone: '926789012',
        nif: '555666777',
        moradas: [
          { endereco: 'Avenida 25 de Abril 10', codPostal: '9000-123', cidade: 'Funchal', principal: true }
        ]
      }
    ]);
    console.log(`${clientes.length} clientes criados`);

    const [cliente1, cliente2, cliente3, cliente4, cliente5] = clientes;
    const [prod1, prod2, prod3, prod4, prod5, prod6, prod7, prod8, prod9, prod10, prod11, prod12] = produtos;

    // Encomendas
    const encomendas = await Encomenda.insertMany([
      {
        cliente: cliente1._id,
        dataEncomenda: new Date('2024-01-15'),
        estado: 'Entregue',
        itens: [
          { produto: prod1._id, nomeProduto: prod1.nome, quantidade: 1, precoUnitario: prod1.preco },
          { produto: prod7._id, nomeProduto: prod7.nome, quantidade: 1, precoUnitario: prod7.preco }
        ],
        total: prod1.preco + prod7.preco,
        observacoes: 'Entrega em horário comercial'
      },
      {
        cliente: cliente2._id,
        dataEncomenda: new Date('2024-02-10'),
        estado: 'Enviada',
        itens: [
          { produto: prod3._id, nomeProduto: prod3.nome, quantidade: 1, precoUnitario: prod3.preco },
          { produto: prod4._id, nomeProduto: prod4.nome, quantidade: 1, precoUnitario: prod4.preco },
          { produto: prod12._id, nomeProduto: prod12.nome, quantidade: 1, precoUnitario: prod12.preco }
        ],
        total: prod3.preco + prod4.preco + prod12.preco
      },
      {
        cliente: cliente3._id,
        dataEncomenda: new Date('2024-03-05'),
        estado: 'Paga',
        itens: [
          { produto: prod5._id, nomeProduto: prod5.nome, quantidade: 1, precoUnitario: prod5.preco },
          { produto: prod6._id, nomeProduto: prod6.nome, quantidade: 1, precoUnitario: prod6.preco }
        ],
        total: prod5.preco + prod6.preco
      },
      {
        cliente: cliente4._id,
        dataEncomenda: new Date('2024-03-20'),
        estado: 'Pendente',
        itens: [
          { produto: prod10._id, nomeProduto: prod10.nome, quantidade: 2, precoUnitario: prod10.preco }
        ],
        total: prod10.preco * 2
      },
      {
        cliente: cliente5._id,
        dataEncomenda: new Date('2024-02-28'),
        estado: 'Entregue',
        itens: [
          { produto: prod9._id, nomeProduto: prod9.nome, quantidade: 1, precoUnitario: prod9.preco },
          { produto: prod11._id, nomeProduto: prod11.nome, quantidade: 1, precoUnitario: prod11.preco }
        ],
        total: prod9.preco + prod11.preco,
        observacoes: 'Cliente pediu fatura com NIF'
      }
    ]);
    console.log(`${encomendas.length} encomendas criadas`);

    console.log('\n✅ Seed concluído com sucesso!');
    console.log(`   Categorias: ${categorias.length}`);
    console.log(`   Marcas: ${marcas.length}`);
    console.log(`   Fornecedores: ${fornecedores.length}`);
    console.log(`   Produtos: ${produtos.length}`);
    console.log(`   Clientes: ${clientes.length}`);
    console.log(`   Encomendas: ${encomendas.length}`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Erro no seed:', err);
    process.exit(1);
  }
}

seed();
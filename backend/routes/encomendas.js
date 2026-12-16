const express = require('express');
const router = express.Router();
const Encomenda = require('../models/Encomenda');
const Produto = require('../models/Produto');
const Cliente = require('../models/Cliente');

router.get('/', async (req, res) => {
  try {
    const { cliente, estado, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (cliente) filter.cliente = cliente;
    if (estado) filter.estado = estado;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const encomendas = await Encomenda.find(filter)
      .populate('cliente', 'nome email')
      .populate('itens.produto', 'nome preco')
      .sort({ dataEncomenda: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Encomenda.countDocuments(filter);
    res.json({
      data: encomendas,
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const encomenda = await Encomenda.findById(req.params.id)
      .populate('cliente', 'nome email telefone moradas')
      .populate('itens.produto', 'nome preco imagemUrl');
    if (!encomenda) return res.status(404).json({ error: 'Encomenda não encontrada' });
    res.json(encomenda);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { cliente, itens, observacoes } = req.body;

    const clienteExists = await Cliente.findById(cliente);
    if (!clienteExists) return res.status(400).json({ error: 'Cliente não existe' });

    let total = 0;
    const populatedItems = [];

    for (const item of itens) {
      const produto = await Produto.findById(item.produto);
      if (!produto) return res.status(400).json({ error: `Produto ${item.produto} não encontrado` });
      if (!produto.ativo) return res.status(400).json({ error: `Produto ${produto.nome} não está ativo` });
      if (produto.stock < item.quantidade) return res.status(400).json({ error: `Stock insuficiente para ${produto.nome}` });

      const precoUnitario = produto.preco;
      total += precoUnitario * item.quantidade;

      populatedItems.push({
        produto: produto._id,
        nomeProduto: produto.nome,
        quantidade: item.quantidade,
        precoUnitario
      });

      produto.stock -= item.quantidade;
      await produto.save();
    }

    const encomenda = new Encomenda({
      cliente,
      itens: populatedItems,
      total,
      observacoes
    });

    await encomenda.save();
    await encomenda.populate('cliente', 'nome email');
    await encomenda.populate('itens.produto', 'nome preco');

    res.status(201).json(encomenda);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { estado, observacoes } = req.body;
    const update = {};
    if (estado) update.estado = estado;
    if (observacoes !== undefined) update.observacoes = observacoes;
    if (estado === 'Entregue') update.dataEntrega = new Date();

    const encomenda = await Encomenda.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true
    })
      .populate('cliente', 'nome email')
      .populate('itens.produto', 'nome preco');

    if (!encomenda) return res.status(404).json({ error: 'Encomenda não encontrada' });
    res.json(encomenda);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const encomenda = await Encomenda.findById(req.params.id);
    if (!encomenda) return res.status(404).json({ error: 'Encomenda não encontrada' });

    if (['Enviada', 'Entregue'].includes(encomenda.estado)) {
      return res.status(400).json({ error: 'Não é possível eliminar encomenda enviada ou entregue' });
    }

    for (const item of encomenda.itens) {
      const produto = await Produto.findById(item.produto);
      if (produto) {
        produto.stock += item.quantidade;
        await produto.save();
      }
    }

    await encomenda.deleteOne();
    res.json({ message: 'Encomenda eliminada e stock reposto' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
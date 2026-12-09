const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto');

const populateRefs = [
  { path: 'categoria', select: 'nome' },
  { path: 'marca', select: 'nome' },
  { path: 'fornecedor', select: 'nome' }
];

router.get('/', async (req, res) => {
  try {
    const { categoria, marca, fornecedor, ativo, search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (categoria) filter.categoria = categoria;
    if (marca) filter.marca = marca;
    if (fornecedor) filter.fornecedor = fornecedor;
    if (ativo !== undefined) filter.ativo = ativo === 'true';
    if (search) filter.$text = { $search: search };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const produtos = await Produto.find(filter)
      .populate(populateRefs)
      .sort({ nome: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Produto.countDocuments(filter);
    res.json({
      data: produtos,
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
    const produto = await Produto.findById(req.params.id).populate(populateRefs);
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(produto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const produto = new Produto(req.body);
    await produto.save();
    await produto.populate(populateRefs);
    res.status(201).json(produto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate(populateRefs);
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(produto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const produto = await Produto.findByIdAndDelete(req.params.id);
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json({ message: 'Produto eliminado' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
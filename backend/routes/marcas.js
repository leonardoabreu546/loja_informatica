const express = require('express');
const router = express.Router();
const Marca = require('../models/Marca');

router.get('/', async (req, res) => {
  try {
    const marcas = await Marca.find().sort({ nome: 1 });
    res.json(marcas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const marca = await Marca.findById(req.params.id);
    if (!marca) return res.status(404).json({ error: 'Marca não encontrada' });
    res.json(marca);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const marca = new Marca(req.body);
    await marca.save();
    res.status(201).json(marca);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const marca = await Marca.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!marca) return res.status(404).json({ error: 'Marca não encontrada' });
    res.json(marca);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const marca = await Marca.findByIdAndDelete(req.params.id);
    if (!marca) return res.status(404).json({ error: 'Marca não encontrada' });
    res.json({ message: 'Marca eliminada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
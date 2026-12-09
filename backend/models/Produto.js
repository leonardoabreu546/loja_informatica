const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome do produto é obrigatório'],
    trim: true,
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [100, 'Nome não pode exceder 100 caracteres']
  },
  descricao: {
    type: String,
    trim: true,
    maxlength: [1000, 'Descrição não pode exceder 1000 caracteres']
  },
  preco: {
    type: Number,
    required: [true, 'Preço é obrigatório'],
    min: [0, 'Preço não pode ser negativo']
  },
  stock: {
    type: Number,
    required: [true, 'Stock é obrigatório'],
    min: [0, 'Stock não pode ser negativo'],
    default: 0
  },
  categoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Categoria',
    required: [true, 'Categoria é obrigatória']
  },
  marca: {
    type: String,
    trim: true,
    maxlength: [50, 'Marca não pode exceder 50 caracteres']
  },
  imagemUrl: {
    type: String,
    trim: true
  },
  ativo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

produtoSchema.index({ nome: 'text', descricao: 'text' });
produtoSchema.index({ categoria: 1 });
produtoSchema.index({ ativo: 1 });

module.exports = mongoose.model('Produto', produtoSchema);
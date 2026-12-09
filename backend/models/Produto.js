const mongoose = require('mongoose');

const especificacoesSchema = new mongoose.Schema({
  processador: { type: String, trim: true },
  ram: { type: String, trim: true },
  armazenamento: { type: String, trim: true },
  garantiaMeses: { type: Number, min: 0 }
}, { _id: false });

const produtoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome do produto é obrigatório'],
    trim: true,
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [100, 'Nome não pode exceder 100 caracteres']
  },
  sku: {
    type: String,
    required: [true, 'SKU é obrigatório'],
    unique: true,
    trim: true,
    uppercase: true,
    minlength: [3, 'SKU deve ter pelo menos 3 caracteres'],
    maxlength: [50, 'SKU não pode exceder 50 caracteres']
  },
  preco: {
    type: mongoose.Types.Decimal128,
    required: [true, 'Preço é obrigatório'],
    validate: {
      validator: function(v) {
        return v > 0;
      },
      message: 'Preço deve ser maior que zero'
    }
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
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Marca',
    required: [true, 'Marca é obrigatória']
  },
  fornecedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Fornecedor',
    required: [true, 'Fornecedor é obrigatório']
  },
  especificacoes: especificacoesSchema,
  ativo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

produtoSchema.index({ nome: 'text', sku: 'text' });
produtoSchema.index({ categoria: 1 });
produtoSchema.index({ marca: 1 });
produtoSchema.index({ fornecedor: 1 });
produtoSchema.index({ ativo: 1 });
produtoSchema.index({ sku: 1 }, { unique: true });

module.exports = mongoose.model('Produto', produtoSchema);
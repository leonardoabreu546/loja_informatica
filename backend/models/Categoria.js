const mongoose = require('mongoose');

const categoriaSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome da categoria é obrigatório'],
    unique: true,
    trim: true,
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [50, 'Nome não pode exceder 50 caracteres']
  },
  descricao: {
    type: String,
    trim: true,
    maxlength: [200, 'Descrição não pode exceder 200 caracteres']
  },
  ativa: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

categoriaSchema.index({ nome: 1 }, { unique: true });

module.exports = mongoose.model('Categoria', categoriaSchema);
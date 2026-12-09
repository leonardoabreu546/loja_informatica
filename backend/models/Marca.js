const mongoose = require('mongoose');

const marcaSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome da marca é obrigatório'],
    unique: true,
    trim: true,
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [50, 'Nome não pode exceder 50 caracteres']
  },
  paisOrigem: {
    type: String,
    trim: true,
    maxlength: [50, 'País de origem não pode exceder 50 caracteres']
  },
  siteOficial: {
    type: String,
    trim: true,
    match: [/^https?:\/\/.+/, 'URL inválida']
  }
}, {
  timestamps: true
});

marcaSchema.index({ nome: 1 }, { unique: true });

module.exports = mongoose.model('Marca', marcaSchema);
const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema({
  email: { type: String, trim: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, 'Email inválido'] },
  telefone: { type: String, trim: true }
}, { _id: false });

const moradaSchema = new mongoose.Schema({
  endereco: { type: String, required: true, trim: true },
  codPostal: { type: String, required: true, trim: true },
  cidade: { type: String, required: true, trim: true }
}, { _id: false });

const fornecedorSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome do fornecedor é obrigatório'],
    trim: true,
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [100, 'Nome não pode exceder 100 caracteres']
  },
  nif: {
    type: String,
    required: [true, 'NIF é obrigatório'],
    unique: true,
    trim: true,
    match: [/^\d{9}$/, 'NIF deve ter 9 dígitos']
  },
  contacto: contactoSchema,
  morada: moradaSchema
}, {
  timestamps: true
});

fornecedorSchema.index({ nif: 1 }, { unique: true });
fornecedorSchema.index({ nome: 'text' });

module.exports = mongoose.model('Fornecedor', fornecedorSchema);
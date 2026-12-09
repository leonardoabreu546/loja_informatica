const mongoose = require('mongoose');

const enderecoSchema = new mongoose.Schema({
  rua: { type: String, required: true, trim: true },
  numero: { type: String, required: true, trim: true },
  complemento: { type: String, trim: true },
  codigoPostal: { type: String, required: true, trim: true },
  localidade: { type: String, required: true, trim: true },
  pais: { type: String, required: true, trim: true, default: 'Portugal' }
}, { _id: false });

const clienteSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
    minlength: [2, 'Nome deve ter pelo menos 2 caracteres'],
    maxlength: [100, 'Nome não pode exceder 100 caracteres']
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Email inválido']
  },
  telefone: {
    type: String,
    trim: true,
    match: [/^\+?[\d\s\-]{9,}$/, 'Telefone inválido']
  },
  nif: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
    match: [/^\d{9}$/, 'NIF deve ter 9 dígitos']
  },
  endereco: enderecoSchema,
  ativo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

clienteSchema.index({ email: 1 }, { unique: true });
clienteSchema.index({ nif: 1 }, { unique: true, sparse: true });
clienteSchema.index({ nome: 'text' });

module.exports = mongoose.model('Cliente', clienteSchema);
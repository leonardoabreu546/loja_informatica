const mongoose = require('mongoose');

const moradaSchema = new mongoose.Schema({
  endereco: { type: String, required: true, trim: true },
  codPostal: { type: String, required: true, trim: true },
  cidade: { type: String, required: true, trim: true },
  principal: { type: Boolean, default: false }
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
  moradas: {
    type: [moradaSchema],
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'Cliente deve ter pelo menos uma morada'
    }
  },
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
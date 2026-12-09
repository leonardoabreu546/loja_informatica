const mongoose = require('mongoose');

const itemEncomendaSchema = new mongoose.Schema({
  produto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Produto',
    required: true
  },
  quantidade: {
    type: Number,
    required: true,
    min: [1, 'Quantidade mínima é 1']
  },
  precoUnitario: {
    type: Number,
    required: true,
    min: [0, 'Preço não pode ser negativo']
  }
}, { _id: false });

const encomendaSchema = new mongoose.Schema({
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: [true, 'Cliente é obrigatório']
  },
  items: {
    type: [itemEncomendaSchema],
    required: true,
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'Encomenda deve ter pelo menos um item'
    }
  },
  total: {
    type: Number,
    required: true,
    min: [0, 'Total não pode ser negativo']
  },
  estado: {
    type: String,
    enum: {
      values: ['pendente', 'confirmada', 'enviada', 'entregue', 'cancelada'],
      message: 'Estado inválido'
    },
    default: 'pendente'
  },
  dataEncomenda: {
    type: Date,
    default: Date.now
  },
  dataEntrega: {
    type: Date
  },
  observacoes: {
    type: String,
    trim: true,
    maxlength: [500, 'Observações não podem exceder 500 caracteres']
  }
}, {
  timestamps: true
});

encomendaSchema.index({ cliente: 1, dataEncomenda: -1 });
encomendaSchema.index({ estado: 1 });
encomendaSchema.index({ dataEncomenda: -1 });

module.exports = mongoose.model('Encomenda', encomendaSchema);
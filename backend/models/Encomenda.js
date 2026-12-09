const mongoose = require('mongoose');

const itemEncomendaSchema = new mongoose.Schema({
  produto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Produto',
    required: true
  },
  nomeProduto: {
    type: String,
    required: true,
    trim: true
  },
  quantidade: {
    type: Number,
    required: true,
    min: [1, 'Quantidade mínima é 1']
  },
  precoUnitario: {
    type: mongoose.Types.Decimal128,
    required: true,
    validate: {
      validator: function(v) {
        return v >= 0;
      },
      message: 'Preço unitário não pode ser negativo'
    }
  }
}, { _id: false });

const encomendaSchema = new mongoose.Schema({
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: [true, 'Cliente é obrigatório']
  },
  dataEncomenda: {
    type: Date,
    required: [true, 'Data da encomenda é obrigatória'],
    default: Date.now
  },
  estado: {
    type: String,
    enum: {
      values: ['Pendente', 'Paga', 'Enviada', 'Cancelada', 'Entregue'],
      message: 'Estado inválido'
    },
    default: 'Pendente'
  },
  itens: {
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
    type: mongoose.Types.Decimal128,
    required: [true, 'Total é obrigatório'],
    validate: {
      validator: function(v) {
        return v >= 0;
      },
      message: 'Total não pode ser negativo'
    }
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
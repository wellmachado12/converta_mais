const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  campaign: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Em processo', 'Convertido', 'Perdido'],
    default: 'Em processo'
  },
  temperature: {
    type: String,
    enum: ['Quente', 'Morno', 'Frio'],
    default: 'Morno'
  },
  name: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    trim: true,
    lowercase: true,
    unique: true,
    validate: {
      validator: function(v) {
        return /\S+@\S+\.\S+/.test(v);
      },
      message: props => `${props.value} não é um email válido!`
    }
  },
  phone: {
    type: String,
    required: [true, 'Telefone é obrigatório'],
    trim: true
  },
  origin: {
    type: String,
    default: ''
  },
  registeredAt: {
    type: Date,
    default: Date.now
  },
  convertedAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Índice para busca mais rápida
leadSchema.index({ email: 1 });
leadSchema.index({ status: 1 });
leadSchema.index({ campaign: 1 });
leadSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Lead', leadSchema);
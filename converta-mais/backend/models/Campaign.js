const mongoose = require('mongoose');

const CampaignSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
  },
  name: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: 'Ativa',
  },
  category: {
    type: String,
  },
  conversionGoal: {
    type: Number,
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
  origin: {
    type: String,
  },
  description: {
    type: String,
  },
  complement: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('campaign', CampaignSchema);

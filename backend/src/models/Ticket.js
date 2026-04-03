const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
  message: { type: String, required: true },
  category: String,
  priority: String,
  signals: [String],
  confidence: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ticket', TicketSchema);
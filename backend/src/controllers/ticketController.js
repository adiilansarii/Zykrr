const Ticket = require('../models/Ticket');
const { analyzeTicket } = require('../services/analyzer');

exports.analyzeAndSave = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    const analysis = analyzeTicket(message);
    
    const newTicket = new Ticket({
      message,
      ...analysis
    });

    await newTicket.save();
    res.status(201).json(newTicket);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getRecent = async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 }).limit(20);
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: "Fetch error" });
  }
};
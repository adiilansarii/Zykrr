const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const ticketController = require('./controllers/ticketController');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/tickets/analyze', ticketController.analyzeAndSave);
app.get('/api/tickets', ticketController.getRecent);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ticketDB';

mongoose.connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server on ${PORT}`));
  })
  .catch(err => console.log(err));
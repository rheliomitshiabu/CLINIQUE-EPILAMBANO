require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/status', (req, res) => {
  res.json({
    etablissement: 'Clinique Epilambano',
    service: 'Arthemys Tech Smart',
    statut: 'En ligne'
  });
});

app.listen(PORT, () => {
  console.log(`Serveur Clinique Epilambano actif sur le port ${PORT}`);
});

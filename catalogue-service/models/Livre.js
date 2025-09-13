const mongoose = require('mongoose');

const livreSchema = new mongoose.Schema({
  titre: String,
  auteur: String,
  categorie: String,
  disponible: { type: Boolean, default: true }
});

module.exports = mongoose.model('Livre', livreSchema);

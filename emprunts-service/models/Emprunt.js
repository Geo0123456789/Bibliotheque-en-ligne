const mongoose = require("mongoose");

const empruntSchema = new mongoose.Schema({
  livre_id: { type: mongoose.Schema.Types.ObjectId, ref: "Livre", required: true },
  emprunter: { type: Boolean, default: true },
  date_emprunt: { type: Date, default: Date.now },
  date_retour: { type: Date, default: null },
});

module.exports = mongoose.model("Emprunt", empruntSchema);

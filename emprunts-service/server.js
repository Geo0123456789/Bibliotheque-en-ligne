const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Emprunt = require("./models/Emprunt");
const Livre = require("../catalogue-service/models/Livre"); 

const app = express();
app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb://localhost:27017/empruntsDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(" Connecté à MongoDB (empruntsDB)"))
  .catch((err) => console.error("Erreur MongoDB :", err));


app.get("/emprunts", async (req, res) => {
  try {
    const emprunts = await Emprunt.find().populate("livre_id").lean();
    res.json(emprunts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/emprunts", async (req, res) => {
  try {
    const { livre_id } = req.body;

    
    const livre = await Livre.findById(livre_id);
    if (!livre) return res.status(404).json({ error: "Livre introuvable" });
    if (!livre.disponible) return res.status(400).json({ error: "Livre déjà emprunté" });

    
    const emprunt = new Emprunt({ livre_id });
    await emprunt.save();

    
    livre.disponible = false;
    await livre.save();

    res.status(201).json(emprunt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put("/emprunts/:id/retour", async (req, res) => {
  try {
    const emprunt = await Emprunt.findById(req.params.id);
    if (!emprunt) return res.status(404).json({ error: "Emprunt introuvable" });

    emprunt.date_retour = new Date();
    await emprunt.save();

    
    const livre = await Livre.findById(emprunt.livre_id);
    if (livre) {
      livre.disponible = true;
      await livre.save();
    }

    res.json(emprunt);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Emprunts service en écoute sur le port ${PORT}`);
});

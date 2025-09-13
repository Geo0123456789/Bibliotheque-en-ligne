const express = require("express");
const router = express.Router();
const checkApiKey = require("../middleware/auth");
const LivreController = require("../controllers/livreController");


router.use(checkApiKey);


router.get("/", async (req, res) => {
  try {
    const controller = new LivreController();
    const livres = await controller.index(req, res);
    res.json(livres);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const controller = new LivreController();
    const livre = await controller.show(req, res);
    if (!livre) return res.status(404).json({ error: "Not found" });
    res.json(livre);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const controller = new LivreController();
    const newLivre = await controller.store(req, res);
    res.status(201).json(newLivre);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

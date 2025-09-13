const express = require("express");
const router = express.Router();
const checkApiKey = require("../middleware/auth");
const EmpruntController = require("../controllers/empruntController");


router.use(checkApiKey);


router.get("/", async (req, res) => {
  try {
    const controller = new EmpruntController();
    const emprunts = await controller.index(req, res);
    res.json(emprunts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const controller = new EmpruntController();
    const created = await controller.store(req, res);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.put("/:id/return", async (req, res) => {
  try {
    const controller = new EmpruntController();
    const result = await controller.returnBook(req, res);
    if (!result) return res.status(404).json({ error: "Not found or already returned" });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

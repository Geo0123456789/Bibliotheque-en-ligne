const Livre = require("../models/Livre");

class LivreController {
  async index() {
    return await Livre.find().lean();
  }

  async show(req) {
    const id = req.params.id;
    return await Livre.findById(id).lean();
  }

  async store(req) {
    const payload = req.body;
    if (!payload.titre || !payload.auteur) {
      throw new Error("titre et auteur requis");
    }
    const livre = new Livre({
      titre: payload.titre,
      auteur: payload.auteur,
      categorie: payload.categorie || "",
      disponible: payload.disponible !== undefined ? payload.disponible : true
    });
    return await livre.save();
  }
}

module.exports = LivreController;

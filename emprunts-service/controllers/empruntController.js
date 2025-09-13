const Emprunt = require("../models/Emprunt");

class EmpruntController {
  async index() {
    return await Emprunt.find().lean();
  }

  async store(req) {
    const payload = req.body;
    if (!payload.livreId || !payload.utilisateur) {
      throw new Error("livreId et utilisateur requis");
    }

    

    const emprunt = new Emprunt({
      livreId: payload.livreId,
      utilisateur: payload.utilisateur,
      dateEmprunt: payload.dateEmprunt || Date.now(),
      retourne: false
    });
    return await emprunt.save();
  }

  async returnBook(req) {
    const id = req.params.id;
    const emprunt = await Emprunt.findById(id);
    if (!emprunt || emprunt.retourne) return null;
    emprunt.retourne = true;
    emprunt.dateRetour = new Date();
    await emprunt.save();

    
    return emprunt;
  }
}

module.exports = EmpruntController;

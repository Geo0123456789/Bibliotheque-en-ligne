const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const livreRoutes = require("./routes/livreRoutes");

const app = express();
app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb://localhost:27017/catalogueDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connecté à MongoDB (catalogueDB)"))
  .catch((err) => console.error("Erreur MongoDB :", err));


app.use("/livres", livreRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Catalogue service en écoute sur le port ${PORT}`);
});

import express from "express";
const app = express();
import studentRoutes from "./routes/studentRoutes.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

// Configurer la lecture de forma JSON dans le body
app.use(express.json())

// Configurer le route de toutes l'application
app.use("/api/student", studentRoutes);

// Configurer la connection de mongodb Atlas free en ligne
const port = process.env.PORT;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(
        "DB connecter avec succès et Serveur est lancé dans le port 4000",
      );
    });
  })
  .catch((error) => {
    console.log(error);
  });

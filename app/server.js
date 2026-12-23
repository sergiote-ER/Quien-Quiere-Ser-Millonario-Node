import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import kleur from "kleur";
import { router as apiRoutes } from "../routes/routes.js";
import "../database/Conexion.js";

class Server {
  constructor() {
    this.app = express();
    this.apiPath = "/api";

    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(cors());
    this.app.use((req, res, next) => {
      res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
      res.setHeader("Cross-Origin-Embedder-Policy", "unsafe-none");
      next();
    });
    this.app.use(express.json({ limit: "1mb" }));
    this.app.use(express.static("public"));
  }

  routes() {
    this.app.use(this.apiPath, apiRoutes);
  }

  listen() {
    const port = process.env.PORT || 9090;
    this.app.listen(port, () => {
      console.log(kleur.blue(`🔵 Servidor escuchando en: ${port}`));
    });
  }
}

export { Server };
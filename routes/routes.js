import { Router } from "express";
import authController from "../controllers/authController.js";
import userController from "../controllers/userController.js";
import adminController from "../controllers/adminController.js";
import validarJWT from "../middlewares/validarJWT.js";
import userMiddleware from "../middlewares/userMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

export const router = Router();

// --- Autenticación ---
router.post("/registro", authController.registro);
router.post("/login", authController.login);
router.post("/google", authController.google);

// --- Juego (usuario normal) ---
router.get("/usuarios/pregunta", validarJWT, userMiddleware, userController.preguntaGet);
router.post("/usuarios/responder", validarJWT, userMiddleware, userController.postResponder);
router.post("/usuarios/comodin/50", validarJWT, userMiddleware, userController.postComodin50);
router.post("/usuarios/comodin/llamada", validarJWT, userMiddleware, userController.postComodinllamada);
router.post("/usuarios/comodin/publico", validarJWT, userMiddleware, userController.postComodinPublico);
router.post("/usuarios/plantar", validarJWT, userMiddleware, userController.postPlantarse);
router.get("/usuarios/ranking", validarJWT, userMiddleware, userController.rankingGet);

// --- CRUD de usuario para concursantes ---
router.get("/:id", validarJWT, userMiddleware, userController.perfilGet);
router.put("/:id", validarJWT, userMiddleware, userController.perfilPut);
router.delete("/:id", validarJWT, userMiddleware, userController.perfilDelete);

// --- Admin ---
router.post("/admin/preguntas", validarJWT, adminMiddleware, adminController.preguntasPost);
router.get("/admin/preguntas", validarJWT, adminMiddleware, adminController.preguntasGet);
router.put("/admin/preguntas/:id_pregunta", validarJWT, adminMiddleware, adminController.preguntasPut);
router.delete("/admin/preguntas/:id_pregunta", validarJWT, adminMiddleware, adminController.preguntasDelete);

router.get("/admin/usuarios", validarJWT, adminMiddleware, adminController.usuariosGet);
router.get("/admin/usuarios/:id", validarJWT, adminMiddleware, adminController.usuarioGet);
router.delete("/admin/usuarios/:id", validarJWT, adminMiddleware, adminController.usuarioDelete);
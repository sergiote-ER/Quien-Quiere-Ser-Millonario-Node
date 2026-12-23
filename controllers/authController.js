import argon2 from "argon2";
import Usuario from "../models/Usuario.js";
import { generarJWT } from "../helpers/generate_jwt.js";
import { googleVerify } from "../helpers/google-verify.js";

const authController = {
  async registro(req, res) {
    try {
      const { nombre, email, password, edad } = req.body;
      if (!nombre || !email || !password) {
        return res.status(400).json({ msg: "Faltan campos obligatorios." });
      }

      const emailNorm = String(email).trim().toLowerCase();
      const existente = await Usuario.findOne({ where: { email: emailNorm } });

      if (existente) {
        return res.status(409).json({
          msg: "Ese correo ya tiene cuenta. Inicia sesión o entra con Google.",
        });
      }

      const password_hash = await argon2.hash(password);
      const usuario = await Usuario.create({
        nombre: String(nombre).trim(),
        email: emailNorm,
        password_hash,
        edad: edad ?? null,
        provider: "local",
        rol: "concursante",
        premio_acumulado: 0,
      });

      const token = generarJWT(usuario.id_usuario, usuario.rol);
      return res.status(201).json({
        token,
        usuario: {
          id_usuario: usuario.id_usuario,
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
          premio_acumulado: usuario.premio_acumulado,
        },
      });
    } catch (error) {
      console.error("REGISTRO ERROR:", error);
      return res.status(500).json({ msg: "Error en el registro." });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ msg: "Email y contraseña requeridos." });
      }

      const emailNorm = String(email).trim().toLowerCase();
      const usuario = await Usuario.findOne({ where: { email: emailNorm } });

      if (!usuario || !usuario.password_hash) {
        return res.status(401).json({
          msg: "Credenciales inválidas o cuenta registrada solo con Google.",
        });
      }

      const valida = await argon2.verify(usuario.password_hash, password);
      if (!valida) {
        return res.status(401).json({ msg: "Credenciales inválidas." });
      }

      const token = generarJWT(usuario.id_usuario, usuario.rol);
      return res.status(200).json({
        token,
        usuario: {
          id_usuario: usuario.id_usuario,
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
          premio_acumulado: usuario.premio_acumulado,
        },
      });
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      return res.status(500).json({ msg: "Error en el servidor." });
    }
  },

  async google(req, res) {
    try {
      const idToken = req.body?.idToken || req.body?.id_token;
      if (!idToken) {
        return res.status(400).json({ msg: "Falta idToken de Google." });
      }

      const { googleId, correo, nombre } = await googleVerify(idToken);
      const emailNorm = correo.trim().toLowerCase();

      let usuario = await Usuario.findOne({ where: { google_id: googleId } });

      if (!usuario) {
        usuario = await Usuario.findOne({ where: { email: emailNorm } });
        if (usuario) {
          await usuario.update({ google_id: googleId });
        }
      }

      if (!usuario) {
        usuario = await Usuario.create({
          nombre: nombre || emailNorm.split("@")[0],
          email: emailNorm,
          password_hash: null,
          provider: "google",
          google_id: googleId,
          rol: "concursante",
          premio_acumulado: 0,
        });
      }

      const token = generarJWT(usuario.id_usuario, usuario.rol);
      return res.status(200).json({
        token,
        usuario: {
          id_usuario: usuario.id_usuario,
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
          premio_acumulado: usuario.premio_acumulado,
        },
      });
    } catch (error) {
      console.error("GOOGLE AUTH ERROR:", error);
      return res.status(401).json({ msg: "Token de Google inválido." });
    }
  },
};

export default authController;

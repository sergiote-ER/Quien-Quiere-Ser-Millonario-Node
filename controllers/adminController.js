import { response, request } from "express";
import { Conexion } from "../database/Conexion.js";

export const conexion = new Conexion();

function manejarError(res, err, msgFallo = "Error interno del servidor") {
  console.error("❌ Error:", err);

  if (err && err.code === "ER_ACCESS_DENIED_ERROR") {
    return res.status(500).json({
      error: "Error de conexión a la Base de Datos (credenciales incorrectas)",
    });
  }
  if (err && err.code === "ECONNREFUSED") {
    return res.status(500).json({
      error: "No se puede conectar al servidor MySQL",
    });
  }
  if (
    err === "NO_ROWS" ||
    err === null ||
    err === undefined ||
    (Array.isArray(err) && err.length === 0)
  ) {
    return res.status(404).json({ msg: "No se han encontrado registros" });
  }

  return res.status(500).json({ error: msgFallo });
}

const adminController = {
  // Lo de las preguntas no está especificado, pero he entendido que si el admin puede crear preguntas, puede verlas, modificarlas y borrarlas tambien
  // un crud completo y el usuario solo puede ver preguntas, pero no todas de una porque eso seríá hacer trampas, obviamente
  // Si al final sobraba, pues bueno, trabajo que hice en vano pero funciona
  preguntasGet: (req, res) => {
    conexion
      .getPreguntas()
      .then((msg) => {
        console.log("🔵 Listado de preguntas correcto!");
        res.status(200).json(msg);
      })
      .catch((err) => manejarError(res, err));
  },

  preguntasPost: (req, res) => {
    conexion
      .crearPregunta(req.body)
      .then((msg) => {
        console.log("🔵 Pregunta creada correctamente!");
        res.status(201).json(msg);
      })
      .catch((err) => manejarError(res, err, "Error al crear la pregunta"));
  },

  preguntasPut: (req, res) => {
    conexion
      .modificarPregunta(req.params.id_pregunta, req.body)
      .then((msg) => {
        console.log("🔵 Pregunta modificada correctamente!");
        res.status(202).json(msg);
      })
      .catch((err) => manejarError(res, err, "Error al modificar la pregunta"));
  },

  preguntasDelete: (req, res) => {
    conexion
      .borrarPregunta(req.params.id_pregunta)
      .then((msg) => {
        console.log("🔵 Pregunta borrada correctamente!");
        res.status(202).json(msg);
      })
      .catch((err) => manejarError(res, err, "Error al borrar la pregunta"));
  },

  // Con los usuarios me pasa un poco igual que como no sé si habíá que hacerlo, yo puse igualmente un crud de usuarios, 
  // no los crea directamente, en los anteriores trabajos es que lo entendí mal
  usuariosGet: (req, res) => {
    conexion
      .getListadoUsuarios()
      .then((msg) => {
        console.log("🔵 Listado de usuarios correcto!");
        res.status(200).json(msg);
      })
      .catch((err) => manejarError(res, err));
  },

  usuarioGet: (req, res) => {
    conexion
      .getUsuarioPorId(req.params.id)
      .then((msg) => {
        console.log("🔵 Usuario obtenido correctamente!");
        res.status(200).json(msg);
      })
      .catch((err) => manejarError(res, err));
  },

  usuarioDelete: (req, res) => {
    conexion
      .borrarUsuarioPorId(req.params.id)
      .then((msg) => {
        console.log("🔵 Usuario borrado correctamente!");
        res.status(202).json(msg);
      })
      .catch((err) => manejarError(res, err, "Error al borrar el usuario"));
  },
};
export default adminController;

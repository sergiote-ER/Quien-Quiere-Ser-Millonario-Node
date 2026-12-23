import { Conexion } from "../database/Conexion.js";

export const conx = new Conexion();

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

const userController = {
  perfilGet: (req, res) => {
    conx
      .getPerfilUsuario(req.uid)
      .then((usuario) => {
        console.log("🔵 Perfil obtenido correctamente!");
        res.status(200).json(usuario);
      })
      .catch((err) => manejarError(res, err));
  },

  perfilPut: (req, res) => {
    conx
      .actualizarPerfilUsuario(req.uid, req.body)
      .then((usuario) => {
        console.log("🔵 Perfil actualizado correctamente!");
        res.status(200).json(usuario);
      })
      .catch((err) => manejarError(res, err, "Error al actualizar el perfil"));
  },

  perfilDelete: (req, res) => {
    conx
      .borrarPerfilUsuario(req.uid)
      .then((msg) => {
        console.log("🔵 Perfil eliminado correctamente!");
        res.status(202).json(msg);
      })
      .catch((err) => manejarError(res, err, "Error al eliminar el perfil"));
  },

  preguntaGet: (req, res) => {
    const idPregunta = req.query.id_pregunta || req.params.id_pregunta;
    if (!idPregunta) {
      return res.status(400).json({ msg: "Falta id_pregunta" });
    }
    conx
      .getPreguntaJuego(idPregunta)
      .then((pregunta) => {
        console.log("🔵 Pregunta de juego obtenida!");
        res.status(200).json(pregunta);
      })
      .catch((err) => manejarError(res, err));
  },

  postResponder: (req, res) => {
    const { id_pregunta, id_respuesta } = req.body;
    conx
      .responderPregunta(id_pregunta, id_respuesta)
      .then((resultado) => {
        console.log("🔵 Respuesta evaluada!");
        res.status(200).json(resultado);
      })
      .catch((err) => manejarError(res, err, "Error al evaluar la respuesta"));
  },

  sumarPremioPost: (req, res) => {
    conx
      .sumarPremioUsuario(req.uid, req.body.premio)
      .then((usuario) => {
        console.log("🔵 Premio acumulado actualizado!");
        res.status(200).json(usuario);
      })
      .catch((err) => manejarError(res, err, "Error al actualizar el premio"));
  },

  postComodin50: (req, res) => {
    conx
      .comodin50(req.body.id_pregunta)
      .then((data) => {
        console.log("🔵 Comodín 50/50 aplicado!");
        res.status(200).json(data);
      })
      .catch((err) => manejarError(res, err, "Error al usar el comodín 50/50"));
  },

  postComodinllamada: (req, res) => {
    const idPregunta = req.body.id_pregunta || req.query.id_pregunta;
    conx
      .comodinLlamada(idPregunta)
      .then((data) => {
        console.log("🔵 Comodín llamada aplicado!");
        res.status(200).json(data);
      })
      .catch((err) =>
        manejarError(res, err, "Error al usar el comodín llamada"),
      );
  },

  postComodinPublico: (req, res) => {
    conx
      .comodinPublico(req.body.id_pregunta)
      .then((data) => {
        console.log("🔵 Comodín público aplicado!");
        res.status(200).json(data);
      })
      .catch((err) =>
        manejarError(res, err, "Error al usar el comodín público"),
      );
  },

  postPlantarse: (req, res) => {
    const premioRaw = req.body?.premio;
    const premioExtra = Number(premioRaw);
    const maxPremioPermitido = 1000000;

    const premioValido =
      Number.isFinite(premioExtra) &&
      premioExtra > 0 &&
      premioExtra <= maxPremioPermitido;

    const accion = premioValido
      ? conx.sumarPremioUsuario(req.uid, premioExtra)
      : conx.getPerfilUsuario(req.uid);

    accion
      .then((usuario) => {
        res.status(200).json({
          msg: premioValido
            ? `Te has plantado y sumaste ${premioExtra} €.`
            : "Te has plantado sin premio adicional.",
          premio_acumulado: usuario.premio_acumulado,
          usuario,
        });
      })
      .catch((err) => manejarError(res, err, "Error al registrar la retirada"));
  },

  rankingGet: (req, res) => {
    const limite = Number(req.query.limite) || 10;
    conx
      .getRanking(limite)
      .then((ranking) => {
        console.log("🔵 Ranking obtenido de MySQL!");
        res.status(200).json(ranking);
      })
      .catch((err) => manejarError(res, err));
  },
};

export default userController;

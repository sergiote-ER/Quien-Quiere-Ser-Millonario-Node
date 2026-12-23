import Usuario from "../models/Usuario.js";

export const esAdmin = async (req, res, next) => {
  const uid = req.uid || req.dniToken;
  if (!uid) {
    return res
      .status(401)
      .json({
        msg: "No es posible validar el acceso: falta identidad en el token.",
      });
  }

  try {
    const usuario = await Usuario.findByPk(uid, {
      attributes: ["id_usuario", "rol"],
    });

    if (!usuario) {
      return res
        .status(401)
        .json({ msg: "El usuario del token no existe en la BD." });
    }

    if (usuario.rol !== "admin") {
      return res
        .status(403)
        .json({ msg: "Acceso denegado: se requiere rol admin." });
    }

    req.usuario = usuario;
    return next();
  } catch (error) {
    console.error("esAdminBD:", error.message);
    return res.status(500).json({ msg: "Error al validar el rol en la BD." });
  }
};

export default esAdmin;

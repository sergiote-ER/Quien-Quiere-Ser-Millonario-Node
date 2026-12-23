import jwt from "jsonwebtoken";

export const validarJWT = (req, res, next) => {
  const token =
    req.header("x-token") ||
    (req.header("authorization") || "").replace("Bearer ", "").trim();

  if (!token) {
    return res.status(401).json({ msg: "No hay token en la petición." });
  }

  const secret = process.env.SECRETORPRIVATEKEY;
  if (!secret) {
    return res
      .status(500)
      .json({ msg: "SECRETORPRIVATEKEY no está configurada." });
  }

  try {
    const { uid, roles } = jwt.verify(token, secret);
    req.uid = uid;
    req.dniToken = uid; // Compatibilidad con código previo
    req.roles = roles || [];
    return next();
  } catch (error) {
    return res.status(401).json({ msg: "Token no válido." });
  }
};

export default validarJWT;

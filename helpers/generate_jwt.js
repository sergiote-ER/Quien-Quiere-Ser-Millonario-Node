import jwt from "jsonwebtoken";

const getSecret = () => {
  const secret = process.env.SECRETORPRIVATEKEY;
  if (!secret) {
    throw new Error("SECRETORPRIVATEKEY no está configurada.");
  }
  return secret;
};

export const generarJWT = (uid, rol = "concursante") => {
  return jwt.sign({ uid, roles: [rol] }, getSecret(), { expiresIn: "2h" });
};
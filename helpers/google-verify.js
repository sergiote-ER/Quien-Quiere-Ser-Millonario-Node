import { OAuth2Client } from "google-auth-library";

const getClient = () => {
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  if (!googleClientId) {
    throw new Error("GOOGLE_CLIENT_ID no está configurada.");
  }
  return new OAuth2Client(googleClientId);
};

export const googleVerify = async (idToken = "") => {
  if (!idToken) {
    throw new Error("No se recibió idToken de Google.");
  }

  const ticket = await getClient().verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  if (!payload) {
    throw new Error("Payload de Google inválido.");
  }

  const googleId = payload.sub || "";
  const correo = payload.email || "";
  const emailVerificado = Boolean(payload.email_verified);
  const nombre = payload.name || "";

  if (!correo || !emailVerificado) {
    throw new Error("El correo de Google no está verificado.");
  }

  return { googleId, correo, nombre };
};
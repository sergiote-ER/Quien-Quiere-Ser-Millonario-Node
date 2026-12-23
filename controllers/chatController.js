import { response, request } from "express";
import { Conexion } from "../database/Conexion.js";

const noImplementado = (req, res) =>
  res.status(501).json({ msg: "Endpoint pendiente de implementar" });
export const conexion = new Conexion();

const chatController = {
  mensajesGet: noImplementado,
  mensajePost: noImplementado,
};
export default chatController;

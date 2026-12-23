import mongoose from "mongoose";

const mensajeChatSchema = new mongoose.Schema(
  {
    sala: { type: String, required: true, index: true },
    id_usuario: { type: Number, required: true },
    nombre: { type: String, required: true, trim: true },
    texto: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("MensajeChat", mensajeChatSchema);
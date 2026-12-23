import { DataTypes, Model } from "sequelize";
import db from "../database/Conexion.js";

class Pregunta extends Model {}

Pregunta.init(
  {
    id_pregunta: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    enunciado: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: { msg: "El enunciado es obligatorio" } },
    },
    dificultad: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    categoria: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: { msg: "La categoría es obligatoria" } },
    },
  },
  {
    sequelize: db,
    tableName: "preguntas",
    modelName: "Pregunta",
    timestamps: false,
  }
);

export default Pregunta;
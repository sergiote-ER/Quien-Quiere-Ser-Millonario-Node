import { DataTypes, Model } from "sequelize";
import db from "../database/Conexion.js";

class Respuesta extends Model {}

Respuesta.init(
  {
    id_respuesta: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    id_pregunta: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: { msg: "La descripción es obligatoria" } },
    },
    es_correcta: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize: db,
    tableName: "respuestas",
    modelName: "Respuesta",
    timestamps: false,
  }
);

export default Respuesta;
import { DataTypes, Model } from "sequelize";
import db from "../database/Conexion.js";

class PreguntaPartida extends Model {}

PreguntaPartida.init(
  {
    id_partida: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    id_pregunta: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    acertada: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    sequelize: db,
    tableName: "preguntas_partida",
    modelName: "PreguntaPartida",
    timestamps: false,
  }
);

export default PreguntaPartida;
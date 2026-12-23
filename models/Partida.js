import { DataTypes, Model } from "sequelize";
import db from "../database/Conexion.js";

class Partida extends Model {}

Partida.init(
  {
    partida_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    estado: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "activa",
    },
    dificultad_actual: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    puntuacion_actual: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize: db,
    tableName: "partidas",
    modelName: "Partida",
    timestamps: false,
  }
);

export default Partida;
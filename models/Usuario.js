import { DataTypes, Model } from "sequelize";
import db from "../database/Conexion.js";

class Usuario extends Model {}

Usuario.init(
  {
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: "El nombre es obligatorio" },
        len: {
          args: [2, 100],
          msg: "El nombre debe tener entre 2 y 100 caracteres",
        },
      },
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: "Debe ser un correo electrónico válido" },
      },
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    avatar_url: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    // edad: {
    //   type: DataTypes.INTEGER,
    //   allowNull: true,
    //   validate: { min: 0, max: 150 },
    // },
    rol: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "concursante",
      validate: {
        isIn: {
          args: [["concursante", "admin"]],
          msg: "Rol no válido",
        },
      },
    },
    premio_acumulado: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
  },
  {
    sequelize: db,
    tableName: "usuarios",
    modelName: "Usuario",
    timestamps: false,
  }
);

export default Usuario;
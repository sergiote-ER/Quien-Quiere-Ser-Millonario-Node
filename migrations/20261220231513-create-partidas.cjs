"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("partidas", {
      partida_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      id_usuario: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "usuarios",
          key: "id_usuario",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      estado: {
        type: Sequelize.STRING(30),
        allowNull: false,
        defaultValue: "activa",
      },
      dificultad_actual: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      puntuacion_actual: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("partidas");
  },
};

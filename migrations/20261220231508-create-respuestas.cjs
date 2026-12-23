'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('respuestas', {
      id_respuesta: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      id_pregunta: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'preguntas',
          key: 'id_pregunta'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      descripcion: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      es_correcta: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('respuestas');
  }
};
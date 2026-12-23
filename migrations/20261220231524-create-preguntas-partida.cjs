'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('preguntas_partida', {
      id_partida: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: {
          model: 'partidas',
          key: 'partida_id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      id_pregunta: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: {
          model: 'preguntas',
          key: 'id_pregunta'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      acertada: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: null
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('preguntas_partida');
  }
};
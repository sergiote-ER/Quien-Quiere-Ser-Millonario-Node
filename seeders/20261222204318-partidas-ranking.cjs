"use strict";

const PARTIDAS = [
  // Sergio (5 partidas -> 357000)
  { partida_id: 1001, email: "sergio@qqsm.local", estado: "finalizada", dificultad_actual: 10, puntuacion_actual: 125000 },
  { partida_id: 1002, email: "sergio@qqsm.local", estado: "plantado",   dificultad_actual:  9, puntuacion_actual:  64000 },
  { partida_id: 1003, email: "sergio@qqsm.local", estado: "finalizada", dificultad_actual: 10, puntuacion_actual: 125000 },
  { partida_id: 1004, email: "sergio@qqsm.local", estado: "fallada",    dificultad_actual:  8, puntuacion_actual:  32000 },
  { partida_id: 1005, email: "sergio@qqsm.local", estado: "plantado",   dificultad_actual:  6, puntuacion_actual:  11000 },

  // Valeria (3 partidas -> 156000)
  { partida_id: 1006, email: "valeria@qqsm.local", estado: "finalizada", dificultad_actual: 10, puntuacion_actual: 125000 },
  { partida_id: 1007, email: "valeria@qqsm.local", estado: "plantado",   dificultad_actual:  7, puntuacion_actual:  30000 },
  { partida_id: 1008, email: "valeria@qqsm.local", estado: "fallada",    dificultad_actual:  2, puntuacion_actual:   1000 },

  // Mateo (3 partidas -> 96000)
  { partida_id: 1009, email: "mateo@qqsm.local", estado: "plantado",   dificultad_actual: 9, puntuacion_actual: 64000 },
  { partida_id: 1010, email: "mateo@qqsm.local", estado: "finalizada", dificultad_actual: 8, puntuacion_actual: 32000 },
  { partida_id: 1011, email: "mateo@qqsm.local", estado: "fallada",    dificultad_actual: 1, puntuacion_actual:     0 },

  // Nuria (2 partidas -> 65000)
  { partida_id: 1012, email: "nuria@qqsm.local", estado: "plantado", dificultad_actual: 9, puntuacion_actual: 64000 },
  { partida_id: 1013, email: "nuria@qqsm.local", estado: "fallada",  dificultad_actual: 3, puntuacion_actual:  1000 },

  // Iker (2 partidas -> 33000)
  { partida_id: 1014, email: "iker@qqsm.local", estado: "finalizada", dificultad_actual: 8, puntuacion_actual: 32000 },
  { partida_id: 1015, email: "iker@qqsm.local", estado: "fallada",    dificultad_actual: 2, puntuacion_actual:  1000 },

  // Alba (1 partida -> 16000)
  { partida_id: 1016, email: "alba@qqsm.local", estado: "plantado", dificultad_actual: 7, puntuacion_actual: 16000 },

  // Hugo (2 partidas -> 2000)
  { partida_id: 1017, email: "hugo@qqsm.local", estado: "fallada", dificultad_actual: 2, puntuacion_actual: 1000 },
  { partida_id: 1018, email: "hugo@qqsm.local", estado: "fallada", dificultad_actual: 1, puntuacion_actual: 1000 },

  // Carmen (1 partida -> 1000)
  { partida_id: 1019, email: "carmen@qqsm.local", estado: "fallada", dificultad_actual: 2, puntuacion_actual: 1000 },
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const emails = [...new Set(PARTIDAS.map((p) => p.email))];
    const [usuarios] = await queryInterface.sequelize.query(
      "SELECT id_usuario, email FROM usuarios WHERE email IN (:emails)",
      { replacements: { emails } },
    );

    const idPorEmail = new Map(usuarios.map((u) => [u.email, u.id_usuario]));
    const filas = [];

    for (const p of PARTIDAS) {
      const id_usuario = idPorEmail.get(p.email);
      if (!id_usuario) continue;

      const [existing] = await queryInterface.sequelize.query(
        "SELECT partida_id FROM partidas WHERE partida_id = :partida_id LIMIT 1",
        { replacements: { partida_id: p.partida_id } },
      );

      if (existing.length === 0) {
        filas.push({
          partida_id: p.partida_id,
          id_usuario,
          estado: p.estado,
          dificultad_actual: p.dificultad_actual,
          puntuacion_actual: p.puntuacion_actual,
        });
      }
    }

    if (filas.length > 0) {
      await queryInterface.bulkInsert("partidas", filas);
    }
  },

  async down(queryInterface) {
    const ids = PARTIDAS.map((p) => p.partida_id);
    await queryInterface.bulkDelete("partidas", { partida_id: ids });
  },
};
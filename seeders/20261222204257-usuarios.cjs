"use strict";

const USUARIOS = [
  {
    nombre: "Sergio",
    email: "sergio@qqsm.local",
    rol: "concursante",
    premio_acumulado: 357000,
    avatar_url: null,
  },
  {
    nombre: "Valeria",
    email: "valeria@qqsm.local",
    rol: "concursante",
    premio_acumulado: 156000,
    avatar_url: null,
  },
  {
    nombre: "Mateo",
    email: "mateo@qqsm.local",
    rol: "concursante",
    premio_acumulado: 96000,
    avatar_url: null,
  },
  {
    nombre: "Nuria",
    email: "nuria@qqsm.local",
    rol: "concursante",
    premio_acumulado: 65000,
    avatar_url: null,
  },
  {
    nombre: "Iker",
    email: "iker@qqsm.local",
    rol: "concursante",
    premio_acumulado: 33000,
    avatar_url: null,
  },
  {
    nombre: "Alba",
    email: "alba@qqsm.local",
    rol: "concursante",
    premio_acumulado: 16000,
    avatar_url: null,
  },
  {
    nombre: "Hugo",
    email: "hugo@qqsm.local",
    rol: "concursante",
    premio_acumulado: 2000,
    avatar_url: null,
  },
  {
    nombre: "Carmen",
    email: "carmen@qqsm.local",
    rol: "concursante",
    premio_acumulado: 1000,
    avatar_url: null,
  },
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const argon2 = await import("argon2");
    const password_hash = await argon2.default.hash("123456", {
      type: argon2.default.argon2id,
    });

    const filas = [];

    for (const u of USUARIOS) {
      const [existing] = await queryInterface.sequelize.query(
        "SELECT id_usuario FROM usuarios WHERE email = :email LIMIT 1",
        { replacements: { email: u.email } },
      );

      if (existing.length === 0) {
        filas.push({
          nombre: u.nombre,
          email: u.email,
          password_hash,
          avatar_url: u.avatar_url,
          rol: u.rol,
          premio_acumulado: u.premio_acumulado,
        });
      }
    }

    if (filas.length > 0) {
      await queryInterface.bulkInsert("usuarios", filas);
    }
  },

  async down(queryInterface) {
    const emails = USUARIOS.map((u) => u.email);
    await queryInterface.bulkDelete("usuarios", { email: emails });
  },
};
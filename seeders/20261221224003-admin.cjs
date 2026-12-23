"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const email = "admin@qqsm.local";

    const [existing] = await queryInterface.sequelize.query(
      "SELECT id_usuario FROM usuarios WHERE email = :email LIMIT 1",
      { replacements: { email } },
    );

    if (existing.length > 0) return;

    // Argon2 es lo que he usado para cifrar las contraseñas, le pregunté a la IA cual podíá usar para cifrarlas en node
    // y que se pareciese a como lo haciamos en Laravel con MD5 y dijo qe esta era muy buena y casi igual en uso, porque esto si cifra no como md5, 
    // le hice caso a Gemini, la cosa es que en la base de datos no puedo ver sus contraseñas que eso es lo importante
    const argon2 = await import("argon2");
    const password_hash = await argon2.default.hash("admin", {
      type: argon2.default.argon2id,
    });

    await queryInterface.bulkInsert("usuarios", [
      {
        nombre: "admin",
        email,
        password_hash,
        avatar_url: null,
        rol: "admin",
        premio_acumulado: 0,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("usuarios", {
      email: "admin@qqsm.local",
    });
  },
};

import { Sequelize, QueryTypes } from "sequelize";
import dotenv from "dotenv";
import kleur from "kleur";

dotenv.config();

class Conexion {
  constructor() {
    this.sequelize = new Sequelize(
      process.env.DB_DATABASE,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_URL,
        port: process.env.DB_PORT || 3306,
        dialect: "mysql",
        pool: {
          max: Number(process.env.DB_MAXCONNECTIONS) || 10,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
        logging: false,
      },
    );

    this.conectar();
    this.configurarCierre();
  }

  async conectar() {
    try {
      await this.sequelize.authenticate();
      console.log(
        kleur.blue().bold("🔵 Conexión con Sequelize establecida con éxito"),
      );
    } catch (error) {
      console.error(
        kleur.red().bold("❌ Error en la conexión de la BD: "),
        error,
      );
    }
  }

  configurarCierre() {
    process.on("SIGINT", async () => {
      try {
        await this.sequelize.close();
        console.log(
          kleur
            .cyan()
            .bold("✅ Conexiones con Sequelize cerradas correctamente."),
        );
        process.exit(0);
      } catch (error) {
        console.error(kleur.red().bold("Error al cerrar Sequelize: "), error);
        process.exit(1);
      }
    });
  }

  getListadoUsuarios = async () => {
    const rows = await this.sequelize.query(
      "SELECT id_usuario, nombre, email, rol, premio_acumulado FROM usuarios",
      { type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";
    return rows;
  };

  getUsuarioPorId = async (id) => {
    const rows = await this.sequelize.query(
      "SELECT id_usuario, nombre, email, rol, premio_acumulado FROM usuarios WHERE id_usuario = :id LIMIT 1",
      { replacements: { id }, type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";
    return rows[0];
  };

  borrarUsuarioPorId = async (id) => {
    const [, metadata] = await this.sequelize.query(
      "DELETE FROM usuarios WHERE id_usuario = :id",
      { replacements: { id } },
    );
    if (!metadata || metadata.affectedRows === 0) throw "NO_ROWS";
    return { borrados: metadata.affectedRows };
  };

  getPreguntaJuego = async (idPregunta) => {
    const rows = await this.sequelize.query(
      `SELECT id_pregunta, enunciado, dificultad, categoria
       FROM preguntas
       WHERE id_pregunta = :idPregunta
       LIMIT 1`,
      { replacements: { idPregunta }, type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";

    const respuestas = await this.sequelize.query(
      `SELECT id_respuesta, descripcion AS texto
       FROM respuestas
       WHERE id_pregunta = :idPregunta`,
      { replacements: { idPregunta }, type: QueryTypes.SELECT },
    );

    return { ...rows[0], respuestas };
  };

  crearPregunta = async (datos) => {
    const { enunciado, dificultad = 1, categoria = "general" } = datos;
    const [insertId, metadata] = await this.sequelize.query(
      "INSERT INTO preguntas (enunciado, dificultad, categoria) VALUES (:enunciado, :dificultad, :categoria)",
      { replacements: { enunciado, dificultad, categoria } },
    );
    return { id_pregunta: insertId, affectedRows: metadata };
  };

  modificarPregunta = async (id_pregunta, datos) => {
    const { enunciado, dificultad, categoria } = datos;
    const [, metadata] = await this.sequelize.query(
      "UPDATE preguntas SET enunciado = :enunciado, dificultad = :dificultad, categoria = :categoria WHERE id_pregunta = :id_pregunta",
      { replacements: { id_pregunta, enunciado, dificultad, categoria } },
    );
    if (!metadata || metadata.affectedRows === 0) throw "NO_ROWS";
    return { modificados: metadata.affectedRows };
  };

  borrarPregunta = async (id_pregunta) => {
    const [, metadata] = await this.sequelize.query(
      "DELETE FROM preguntas WHERE id_pregunta = :id_pregunta",
      { replacements: { id_pregunta } },
    );
    if (!metadata || metadata.affectedRows === 0) throw "NO_ROWS";
    return { borrados: metadata.affectedRows };
  };

  getPerfilUsuario = async (idUsuario) => {
    const rows = await this.sequelize.query(
      `SELECT id_usuario, nombre, email, rol, premio_acumulado
     FROM usuarios
     WHERE id_usuario = :idUsuario
     LIMIT 1`,
      { replacements: { idUsuario }, type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";
    return rows[0];
  };

  actualizarPerfilUsuario = async (idUsuario, datos) => {
    const { nombre } = datos;
    const [, metadata] = await this.sequelize.query(
      `UPDATE usuarios
     SET nombre = COALESCE(:nombre, nombre)
     WHERE id_usuario = :idUsuario`,
      {
        replacements: {
          idUsuario,
          nombre: nombre ?? null,
        },
      },
    );
    if (!metadata || metadata.affectedRows === 0) throw "NO_ROWS";
    return this.getPerfilUsuario(idUsuario);
  };

  getRanking = async (limite = 10) => {
    const rows = await this.sequelize.query(
      `SELECT id_usuario, nombre, rol, premio_acumulado
     FROM usuarios
     WHERE rol = 'concursante'
     ORDER BY premio_acumulado DESC, id_usuario ASC
     LIMIT :limite`,
      {
        replacements: { limite: Number(limite) || 10 },
        type: QueryTypes.SELECT,
      },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";
    return rows;
  };

  sumarPremioUsuario = async (idUsuario, cantidad) => {
    const monto = Number(cantidad);
    if (!Number.isFinite(monto) || monto < 0) {
      throw new Error("Cantidad de premio no válida");
    }

    const [, metadata] = await this.sequelize.query(
      `UPDATE usuarios
     SET premio_acumulado = premio_acumulado + :monto
     WHERE id_usuario = :idUsuario`,
      { replacements: { idUsuario, monto } },
    );
    if (!metadata || metadata.affectedRows === 0) throw "NO_ROWS";
    return this.getPerfilUsuario(idUsuario);
  };

  borrarPerfilUsuario = async (idUsuario) => {
    const [, metadata] = await this.sequelize.query(
      "DELETE FROM usuarios WHERE id_usuario = :idUsuario",
      { replacements: { idUsuario } },
    );
    if (!metadata || metadata.affectedRows === 0) throw "NO_ROWS";
    return { borrados: metadata.affectedRows };
  };

  responderPregunta = async (idPregunta, idRespuesta) => {
    const rows = await this.sequelize.query(
      `SELECT id_respuesta, es_correcta
       FROM respuestas
       WHERE id_pregunta = :idPregunta AND id_respuesta = :idRespuesta
       LIMIT 1`,
      {
        replacements: { idPregunta, idRespuesta },
        type: QueryTypes.SELECT,
      },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";
    return {
      id_respuesta: rows[0].id_respuesta,
      correcta: Boolean(rows[0].es_correcta),
    };
  };

  comodin50 = async (idPregunta) => {
    const rows = await this.sequelize.query(
      `SELECT id_respuesta, descripcion AS texto, es_correcta
       FROM respuestas
       WHERE id_pregunta = :idPregunta`,
      { replacements: { idPregunta }, type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";

    const correctas = rows.filter((r) => Boolean(r.es_correcta));
    const incorrectas = rows
      .filter((r) => !Boolean(r.es_correcta))
      .sort(() => Math.random() - 0.5);

    const restantesIncorrectas = incorrectas.slice(0, 1);
    const opciones = [...correctas.slice(0, 1), ...restantesIncorrectas]
      .sort(() => Math.random() - 0.5)
      .map(({ id_respuesta, texto }) => ({ id_respuesta, texto }));

    return { comodin: "50_50", opciones };
  };

  comodinPublico = async (idPregunta) => {
    const rows = await this.sequelize.query(
      `SELECT id_respuesta, descripcion AS texto, es_correcta
       FROM respuestas
       WHERE id_pregunta = :idPregunta`,
      { replacements: { idPregunta }, type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";

    const correctas = rows.filter((r) => Boolean(r.es_correcta));
    const incorrectas = rows.filter((r) => !Boolean(r.es_correcta));

    const aciertaPublico = Math.random() < 0.7 && correctas.length > 0;
    const elegida = aciertaPublico
      ? correctas[0]
      : incorrectas[Math.floor(Math.random() * incorrectas.length)] ||
        correctas[0];

    return {
      comodin: "publico",
      acierta_probabilidad: 0.7,
      sugerencia: {
        id_respuesta: elegida.id_respuesta,
        texto: elegida.texto,
      },
    };
  };

  comodinLlamada = async (idPregunta) => {
    const rows = await this.sequelize.query(
      `SELECT id_respuesta, descripcion AS texto, es_correcta
       FROM respuestas
       WHERE id_pregunta = :idPregunta`,
      { replacements: { idPregunta }, type: QueryTypes.SELECT },
    );
    if (!rows || rows.length === 0) throw "NO_ROWS";

    const correcta = rows.find((r) => Boolean(r.es_correcta)) || rows[0];
    return {
      comodin: "llamada",
      sugerencia_id: correcta.id_respuesta,
      mensaje: `Creo que la respuesta es "${correcta.texto}".`,
    };
  };
}

const conexion = new Conexion();
export { conexion, Conexion };
export default conexion.sequelize;
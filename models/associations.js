import Usuario from "./Usuario.js";
import Pregunta from "./Pregunta.js";
import Respuesta from "./Respuesta.js";
import Partida from "./Partida.js";
import PreguntaPartida from "./PreguntaPartida.js";

Usuario.hasMany(Partida, { foreignKey: "id_usuario", as: "partidas" });
Partida.belongsTo(Usuario, { foreignKey: "id_usuario", as: "usuario" });

Pregunta.hasMany(Respuesta, { foreignKey: "id_pregunta", as: "respuestas" });
Respuesta.belongsTo(Pregunta, { foreignKey: "id_pregunta", as: "pregunta" });

Partida.belongsToMany(Pregunta, {
  through: PreguntaPartida,
  foreignKey: "id_partida",
  otherKey: "id_pregunta",
  as: "preguntas",
});

Pregunta.belongsToMany(Partida, {
  through: PreguntaPartida,
  foreignKey: "id_pregunta",
  otherKey: "id_partida",
  as: "partidas",
});
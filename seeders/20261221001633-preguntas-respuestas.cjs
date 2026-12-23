"use strict";

const PREGUNTAS = [
  // Dificultad 1 (10)
  {
    id: 1,
    dificultad: 1,
    categoria: "Geografía",
    enunciado: "¿Cuál es la capital de España?",
    respuestas: ["Madrid", "Barcelona", "Sevilla", "Valencia"],
    correcta: 0,
  },
  {
    id: 2,
    dificultad: 1,
    categoria: "Cultura General",
    enunciado: "¿Cuántos días tiene una semana?",
    respuestas: ["7", "5", "6", "8"],
    correcta: 0,
  },
  {
    id: 3,
    dificultad: 1,
    categoria: "Ciencia",
    enunciado: "¿Qué planeta es conocido como el planeta rojo?",
    respuestas: ["Marte", "Júpiter", "Venus", "Saturno"],
    correcta: 0,
  },
  {
    id: 4,
    dificultad: 1,
    categoria: "Deportes",
    enunciado: "¿Cuántos jugadores forman un equipo de fútbol en el campo?",
    respuestas: ["11", "9", "10", "12"],
    correcta: 0,
  },
  {
    id: 5,
    dificultad: 1,
    categoria: "Literatura",
    enunciado: '¿Quién escribió "Don Quijote de la Mancha"?',
    respuestas: [
      "Miguel de Cervantes",
      "Lope de Vega",
      "Federico García Lorca",
      "Benito Pérez Galdós",
    ],
    correcta: 0,
  },
  {
    id: 6,
    dificultad: 1,
    categoria: "Música",
    enunciado: "¿Cuántas notas musicales básicas hay en la escala diatónica?",
    respuestas: ["7", "5", "6", "8"],
    correcta: 0,
  },
  {
    id: 7,
    dificultad: 1,
    categoria: "Geografía",
    enunciado: "¿Cuál es el océano más grande del planeta?",
    respuestas: ["Pacífico", "Atlántico", "Índico", "Ártico"],
    correcta: 0,
  },
  {
    id: 8,
    dificultad: 1,
    categoria: "Ciencia",
    enunciado: "¿De qué color suele representarse el agua en los mapas?",
    respuestas: ["Azul", "Verde", "Marrón", "Gris"],
    correcta: 0,
  },
  {
    id: 9,
    dificultad: 1,
    categoria: "Cine",
    enunciado: "¿En qué ciudad se encuentra Hollywood?",
    respuestas: ["Los Ángeles", "Nueva York", "Chicago", "Miami"],
    correcta: 0,
  },
  {
    id: 10,
    dificultad: 1,
    categoria: "Tecnología",
    enunciado: '¿Qué significa "WWW" en una dirección web?',
    respuestas: [
      "World Wide Web",
      "Wide World Web",
      "Web World Wi-Fi",
      "World Web Wire",
    ],
    correcta: 0,
  },

  // Dificultad 2 (10)
  {
    id: 11,
    dificultad: 2,
    categoria: "Historia",
    enunciado: "¿En qué año llegó Cristóbal Colón a América?",
    respuestas: ["1492", "1519", "1453", "1504"],
    correcta: 0,
  },
  {
    id: 12,
    dificultad: 2,
    categoria: "Geografía",
    enunciado: "¿Qué río pasa por París?",
    respuestas: ["Sena", "Támesis", "Danubio", "Rin"],
    correcta: 0,
  },
  {
    id: 13,
    dificultad: 2,
    categoria: "Ciencia",
    enunciado: "¿Cuál es el símbolo químico del agua?",
    respuestas: ["H2O", "CO2", "O2", "NaCl"],
    correcta: 0,
  },
  {
    id: 14,
    dificultad: 2,
    categoria: "Arte",
    enunciado: '¿Quién pintó "La noche estrellada"?',
    respuestas: [
      "Vincent van Gogh",
      "Pablo Picasso",
      "Claude Monet",
      "Salvador Dalí",
    ],
    correcta: 0,
  },
  {
    id: 15,
    dificultad: 2,
    categoria: "Deportes",
    enunciado: "¿Cada cuántos años se celebran los Juegos Olímpicos de verano?",
    respuestas: ["4", "2", "3", "5"],
    correcta: 0,
  },
  {
    id: 16,
    dificultad: 2,
    categoria: "Literatura",
    enunciado: "¿En qué obra aparece Sherlock Holmes?",
    respuestas: [
      "Estudio en escarlata",
      "Drácula",
      "Frankenstein",
      "La isla del tesoro",
    ],
    correcta: 0,
  },
  {
    id: 17,
    dificultad: 2,
    categoria: "Tecnología",
    enunciado:
      "¿Qué dispositivo convierte señales digitales en analógicas para una línea telefónica?",
    respuestas: ["Módem", "Switch", "SSD", "GPU"],
    correcta: 0,
  },
  {
    id: 18,
    dificultad: 2,
    categoria: "Geografía",
    enunciado: "¿Cuál es el país más extenso del mundo?",
    respuestas: ["Rusia", "Canadá", "China", "Estados Unidos"],
    correcta: 0,
  },
  {
    id: 19,
    dificultad: 2,
    categoria: "Música",
    enunciado: "¿Cuántas cuerdas tiene habitualmente una guitarra española?",
    respuestas: ["6", "4", "5", "8"],
    correcta: 0,
  },
  {
    id: 20,
    dificultad: 2,
    categoria: "Cultura General",
    enunciado: "¿Cuál es la moneda oficial de Japón?",
    respuestas: ["Yen", "Won", "Yuan", "Dólar"],
    correcta: 0,
  },

  // Dificultad 3 (10)
  {
    id: 21,
    dificultad: 3,
    categoria: "Ciencia",
    enunciado:
      "¿Qué gas absorben principalmente las plantas en la fotosíntesis?",
    respuestas: ["Dióxido de carbono", "Nitrógeno", "Hidrógeno", "Metano"],
    correcta: 0,
  },
  {
    id: 22,
    dificultad: 3,
    categoria: "Historia",
    enunciado: "¿Qué civilización construyó Machu Picchu?",
    respuestas: ["Inca", "Maya", "Azteca", "Olmeca"],
    correcta: 0,
  },
  {
    id: 23,
    dificultad: 3,
    categoria: "Geografía",
    enunciado: "¿Cuál es la cordillera más larga de Sudamérica?",
    respuestas: ["Los Andes", "Los Alpes", "El Himalaya", "Las Rocosas"],
    correcta: 0,
  },
  {
    id: 24,
    dificultad: 3,
    categoria: "Arte",
    enunciado: '¿En qué museo se conserva "La Gioconda"?',
    respuestas: ["Louvre", "Prado", "Uffizi", "Tate Modern"],
    correcta: 0,
  },
  {
    id: 25,
    dificultad: 3,
    categoria: "Tecnología",
    enunciado: "¿Qué significa HTTP en redes?",
    respuestas: [
      "HyperText Transfer Protocol",
      "Host Transfer Text Process",
      "High Transmission Text Path",
      "Hyper Terminal Transfer Proxy",
    ],
    correcta: 0,
  },
  {
    id: 26,
    dificultad: 3,
    categoria: "Deportes",
    enunciado: "¿En qué país se originó el judo?",
    respuestas: ["Japón", "Corea del Sur", "China", "Mongolia"],
    correcta: 0,
  },
  {
    id: 27,
    dificultad: 3,
    categoria: "Literatura",
    enunciado: '¿Quién es el autor de "1984"?',
    respuestas: [
      "George Orwell",
      "Aldous Huxley",
      "Ray Bradbury",
      "H. G. Wells",
    ],
    correcta: 0,
  },
  {
    id: 28,
    dificultad: 3,
    categoria: "Cine",
    enunciado: '¿Quién dirigió "El viaje de Chihiro"?',
    respuestas: [
      "Hayao Miyazaki",
      "Akira Kurosawa",
      "Makoto Shinkai",
      "Isao Takahata",
    ],
    correcta: 0,
  },
  {
    id: 29,
    dificultad: 3,
    categoria: "Ciencia",
    enunciado: "¿Qué órgano humano produce la insulina?",
    respuestas: ["Páncreas", "Hígado", "Riñón", "Bazo"],
    correcta: 0,
  },
  {
    id: 30,
    dificultad: 3,
    categoria: "Geografía",
    enunciado: "¿Qué estrecho separa Europa de África en su punto más cercano?",
    respuestas: ["Gibraltar", "Bósforo", "Ormuz", "Magallanes"],
    correcta: 0,
  },

  // Dificultad 4 (10)
  {
    id: 31,
    dificultad: 4,
    categoria: "Historia",
    enunciado: "¿En qué año cayó el Muro de Berlín?",
    respuestas: ["1989", "1991", "1987", "1985"],
    correcta: 0,
  },
  {
    id: 32,
    dificultad: 4,
    categoria: "Ciencia",
    enunciado: "¿Cuál es el metal líquido a temperatura ambiente?",
    respuestas: ["Mercurio", "Galio", "Bismuto", "Sodio"],
    correcta: 0,
  },
  {
    id: 33,
    dificultad: 4,
    categoria: "Geografía",
    enunciado: "¿Cuál es la capital de Canadá?",
    respuestas: ["Ottawa", "Toronto", "Vancouver", "Montreal"],
    correcta: 0,
  },
  {
    id: 34,
    dificultad: 4,
    categoria: "Arte",
    enunciado: "¿Qué arquitecto diseñó el Museo Guggenheim de Bilbao?",
    respuestas: [
      "Frank Gehry",
      "Santiago Calatrava",
      "Norman Foster",
      "Zaha Hadid",
    ],
    correcta: 0,
  },
  {
    id: 35,
    dificultad: 4,
    categoria: "Tecnología",
    enunciado: "¿Cuántos bits forman un byte estándar?",
    respuestas: ["8", "4", "16", "32"],
    correcta: 0,
  },
  {
    id: 36,
    dificultad: 4,
    categoria: "Literatura",
    enunciado: '¿Qué novela empieza con "Llamadme Ismael"?',
    respuestas: [
      "Moby Dick",
      "La odisea",
      "Robinson Crusoe",
      "El viejo y el mar",
    ],
    correcta: 0,
  },
  {
    id: 37,
    dificultad: 4,
    categoria: "Música",
    enunciado: '¿Qué compositor escribió "Las cuatro estaciones"?',
    respuestas: [
      "Antonio Vivaldi",
      "Johann Sebastian Bach",
      "Wolfgang Amadeus Mozart",
      "Ludwig van Beethoven",
    ],
    correcta: 0,
  },
  {
    id: 38,
    dificultad: 4,
    categoria: "Deportes",
    enunciado:
      "¿Cuántos sets se necesitan para ganar un partido masculino de Grand Slam en tenis?",
    respuestas: ["3", "2", "4", "5"],
    correcta: 0,
  },
  {
    id: 39,
    dificultad: 4,
    categoria: "Ciencia",
    enunciado: "¿Qué partícula subatómica tiene carga negativa?",
    respuestas: ["Electrón", "Protón", "Neutrón", "Positrón"],
    correcta: 0,
  },
  {
    id: 40,
    dificultad: 4,
    categoria: "Cultura General",
    enunciado: "¿Qué idioma es el más hablado como lengua materna en el mundo?",
    respuestas: ["Chino mandarín", "Español", "Inglés", "Hindi"],
    correcta: 0,
  },

  // Dificultad 5 (10)
  {
    id: 41,
    dificultad: 5,
    categoria: "Ciencia",
    enunciado: "¿Qué elemento químico tiene el símbolo Au?",
    respuestas: ["Oro", "Plata", "Argón", "Aluminio"],
    correcta: 0,
  },
  {
    id: 42,
    dificultad: 5,
    categoria: "Literatura",
    enunciado: '¿Quién escribió "Cien años de soledad"?',
    respuestas: [
      "Gabriel García Márquez",
      "Mario Vargas Llosa",
      "Jorge Luis Borges",
      "Julio Cortázar",
    ],
    correcta: 0,
  },
  {
    id: 43,
    dificultad: 5,
    categoria: "Historia",
    enunciado: "¿Qué tratado puso fin a la Primera Guerra Mundial?",
    respuestas: [
      "Tratado de Versalles",
      "Tratado de Utrecht",
      "Paz de Westfalia",
      "Congreso de Viena",
    ],
    correcta: 0,
  },
  {
    id: 44,
    dificultad: 5,
    categoria: "Geografía",
    enunciado: "¿Cuál es el desierto cálido más grande del mundo?",
    respuestas: ["Sáhara", "Gobi", "Kalahari", "Atacama"],
    correcta: 0,
  },
  {
    id: 45,
    dificultad: 5,
    categoria: "Tecnología",
    enunciado: "¿Qué estructura de datos sigue el principio LIFO?",
    respuestas: ["Pila (Stack)", "Cola (Queue)", "Árbol binario", "Grafo"],
    correcta: 0,
  },
  {
    id: 46,
    dificultad: 5,
    categoria: "Arte",
    enunciado:
      '¿A qué movimiento artístico pertenece "El grito" de Edvard Munch?',
    respuestas: ["Expresionismo", "Impresionismo", "Cubismo", "Barroco"],
    correcta: 0,
  },
  {
    id: 47,
    dificultad: 5,
    categoria: "Cine",
    enunciado: '¿Quién compuso la banda sonora de "La lista de Schindler"?',
    respuestas: [
      "John Williams",
      "Hans Zimmer",
      "Ennio Morricone",
      "Howard Shore",
    ],
    correcta: 0,
  },
  {
    id: 48,
    dificultad: 5,
    categoria: "Ciencia",
    enunciado: "¿Qué científico formuló las leyes del movimiento planetario?",
    respuestas: [
      "Johannes Kepler",
      "Galileo Galilei",
      "Nicolás Copérnico",
      "Tycho Brahe",
    ],
    correcta: 0,
  },
  {
    id: 49,
    dificultad: 5,
    categoria: "Geografía",
    enunciado:
      "¿Qué país tiene más husos horarios contando territorios de ultramar?",
    respuestas: ["Francia", "Rusia", "Estados Unidos", "Reino Unido"],
    correcta: 0,
  },
  {
    id: 50,
    dificultad: 5,
    categoria: "Historia",
    enunciado: "¿En qué siglo comenzó la Revolución Industrial?",
    respuestas: ["XVIII", "XVII", "XIX", "XVI"],
    correcta: 0,
  },

  // Dificultad 6 (10)
  {
    id: 51,
    dificultad: 6,
    categoria: "Ciencia",
    enunciado: "¿Cuál es el hueso más pequeño del cuerpo humano?",
    respuestas: ["Estribo", "Yunque", "Martillo", "Clavícula"],
    correcta: 0,
  },
  {
    id: 52,
    dificultad: 6,
    categoria: "Historia",
    enunciado:
      "¿Qué emperador romano legalizó el cristianismo con el Edicto de Milán?",
    respuestas: ["Constantino", "Nerón", "Trajano", "Adriano"],
    correcta: 0,
  },
  {
    id: 53,
    dificultad: 6,
    categoria: "Geografía",
    enunciado: "¿Cuál es la capital de Australia?",
    respuestas: ["Canberra", "Sídney", "Melbourne", "Perth"],
    correcta: 0,
  },
  {
    id: 54,
    dificultad: 6,
    categoria: "Tecnología",
    enunciado: "¿Qué puerto TCP usa por defecto HTTPS?",
    respuestas: ["443", "80", "21", "22"],
    correcta: 0,
  },
  {
    id: 55,
    dificultad: 6,
    categoria: "Literatura",
    enunciado: '¿Qué autor escribió "La metamorfosis"?',
    respuestas: [
      "Franz Kafka",
      "Thomas Mann",
      "Hermann Hesse",
      "Bertolt Brecht",
    ],
    correcta: 0,
  },
  {
    id: 56,
    dificultad: 6,
    categoria: "Música",
    enunciado: "¿En qué ciudad nació Wolfgang Amadeus Mozart?",
    respuestas: ["Salzburgo", "Viena", "Múnich", "Praga"],
    correcta: 0,
  },
  {
    id: 57,
    dificultad: 6,
    categoria: "Ciencia",
    enunciado:
      "¿Qué vitamina se sintetiza principalmente en la piel con luz solar?",
    respuestas: ["Vitamina D", "Vitamina C", "Vitamina B12", "Vitamina K"],
    correcta: 0,
  },
  {
    id: 58,
    dificultad: 6,
    categoria: "Geografía",
    enunciado: "¿Qué mar baña las costas de Jordania e Israel?",
    respuestas: ["Mar Muerto", "Mar Caspio", "Mar Negro", "Mar Egeo"],
    correcta: 0,
  },
  {
    id: 59,
    dificultad: 6,
    categoria: "Deportes",
    enunciado: "¿Qué selección ganó el primer Mundial de fútbol en 1930?",
    respuestas: ["Uruguay", "Brasil", "Argentina", "Italia"],
    correcta: 0,
  },
  {
    id: 60,
    dificultad: 6,
    categoria: "Arte",
    enunciado: '¿Qué escultor creó el "David" de mármol en Florencia?',
    respuestas: ["Miguel Ángel", "Donatello", "Bernini", "Verrocchio"],
    correcta: 0,
  },

  // Dificultad 7 (10)
  {
    id: 61,
    dificultad: 7,
    categoria: "Ciencia",
    enunciado: "¿Qué elemento tiene número atómico 79?",
    respuestas: ["Oro", "Platino", "Mercurio", "Plomo"],
    correcta: 0,
  },
  {
    id: 62,
    dificultad: 7,
    categoria: "Historia",
    enunciado:
      "¿Cómo se llamaba el barco en el que Charles Darwin viajó por el mundo?",
    respuestas: ["HMS Beagle", "HMS Endeavour", "Santa María", "Victoria"],
    correcta: 0,
  },
  {
    id: 63,
    dificultad: 7,
    categoria: "Geografía",
    enunciado: "¿Cuál es el lago más profundo del mundo?",
    respuestas: ["Baikal", "Tanganica", "Superior", "Victoria"],
    correcta: 0,
  },
  {
    id: 64,
    dificultad: 7,
    categoria: "Tecnología",
    enunciado:
      "¿Qué algoritmo de ordenación tiene complejidad temporal media O(n log n) y suele ser in-place?",
    respuestas: ["QuickSort", "BubbleSort", "SelectionSort", "Bogosort"],
    correcta: 0,
  },
  {
    id: 65,
    dificultad: 7,
    categoria: "Literatura",
    enunciado: '¿Quién escribió "Rayuela"?',
    respuestas: [
      "Julio Cortázar",
      "Carlos Fuentes",
      "Juan Rulfo",
      "Ernesto Sabato",
    ],
    correcta: 0,
  },
  {
    id: 66,
    dificultad: 7,
    categoria: "Ciencia",
    enunciado:
      "¿Qué constante física representa la velocidad de la luz en el vacío?",
    respuestas: ["c", "h", "G", "k"],
    correcta: 0,
  },
  {
    id: 67,
    dificultad: 7,
    categoria: "Arte",
    enunciado: '¿Qué pintor español es autor de "Las meninas"?',
    respuestas: [
      "Diego Velázquez",
      "Francisco de Goya",
      "El Greco",
      "Bartolomé Esteban Murillo",
    ],
    correcta: 0,
  },
  {
    id: 68,
    dificultad: 7,
    categoria: "Geografía",
    enunciado: "¿Qué país tiene la mayor cantidad de islas del mundo?",
    respuestas: ["Suecia", "Indonesia", "Filipinas", "Noruega"],
    correcta: 0,
  },
  {
    id: 69,
    dificultad: 7,
    categoria: "Historia",
    enunciado: "¿En qué año se proclamó la Segunda República Española?",
    respuestas: ["1931", "1923", "1936", "1939"],
    correcta: 0,
  },
  {
    id: 70,
    dificultad: 7,
    categoria: "Cultura General",
    enunciado: '¿Qué significa el término latino "status quo"?',
    respuestas: [
      "Estado actual de las cosas",
      "Por encima de la ley",
      "A la medida",
      "Contra la costumbre",
    ],
    correcta: 0,
  },

  // Dificultad 8 (10)
  {
    id: 71,
    dificultad: 8,
    categoria: "Ciencia",
    enunciado: "¿Qué científico descubrió la penicilina en 1928?",
    respuestas: [
      "Alexander Fleming",
      "Louis Pasteur",
      "Robert Koch",
      "Edward Jenner",
    ],
    correcta: 0,
  },
  {
    id: 72,
    dificultad: 8,
    categoria: "Historia",
    enunciado:
      "¿Qué imperio gobernaba Constantinopla antes de su caída en 1453?",
    respuestas: [
      "Imperio bizantino",
      "Imperio otomano",
      "Imperio sasánida",
      "Imperio mongol",
    ],
    correcta: 0,
  },
  {
    id: 73,
    dificultad: 8,
    categoria: "Geografía",
    enunciado: "¿Cuál es la capital de Kazajistán?",
    respuestas: ["Astaná", "Almaty", "Taskent", "Biskek"],
    correcta: 0,
  },
  {
    id: 74,
    dificultad: 8,
    categoria: "Tecnología",
    enunciado:
      "¿Qué forma normal de bases de datos elimina dependencias transitivas?",
    respuestas: ["3FN", "1FN", "BCNF", "2FN"],
    correcta: 0,
  },
  {
    id: 75,
    dificultad: 8,
    categoria: "Literatura",
    enunciado: '¿Qué autor escribió "El extranjero"?',
    respuestas: [
      "Albert Camus",
      "Jean-Paul Sartre",
      "André Gide",
      "Marcel Proust",
    ],
    correcta: 0,
  },
  {
    id: 76,
    dificultad: 8,
    categoria: "Ciencia",
    enunciado:
      "¿Qué fenómeno ondulatorio explica la dispersión de la luz en un prisma?",
    respuestas: ["Refracción", "Difracción", "Polarización", "Interferencia"],
    correcta: 0,
  },
  {
    id: 77,
    dificultad: 8,
    categoria: "Música",
    enunciado: '¿Qué obra de Beethoven es conocida como la "Novena Sinfonía"?',
    respuestas: ["Coral", "Heroica", "Pastoral", "Patética"],
    correcta: 0,
  },
  {
    id: 78,
    dificultad: 8,
    categoria: "Geografía",
    enunciado: "¿Qué canal conecta el mar Mediterráneo con el mar Rojo?",
    respuestas: [
      "Canal de Suez",
      "Canal de Panamá",
      "Canal de Corinto",
      "Canal de Kiel",
    ],
    correcta: 0,
  },
  {
    id: 79,
    dificultad: 8,
    categoria: "Historia",
    enunciado:
      "¿Quién fue el primer canciller de la Alemania unificada en 1871?",
    respuestas: [
      "Otto von Bismarck",
      "Konrad Adenauer",
      "Guillermo II",
      "Helmut Kohl",
    ],
    correcta: 0,
  },
  {
    id: 80,
    dificultad: 8,
    categoria: "Arte",
    enunciado:
      "¿Qué corriente pictórica fundaron Georges Braque y Pablo Picasso?",
    respuestas: ["Cubismo", "Dadaísmo", "Fauvismo", "Futurismo"],
    correcta: 0,
  },

  // Dificultad 9 (10)
  {
    id: 81,
    dificultad: 9,
    categoria: "Ciencia",
    enunciado:
      "¿Qué partícula mediadora transmite la interacción electromagnética?",
    respuestas: ["Fotón", "Gluón", "Bosón de Higgs", "Gravitón"],
    correcta: 0,
  },
  {
    id: 82,
    dificultad: 9,
    categoria: "Historia",
    enunciado:
      "¿En qué batalla fue derrotado Napoleón definitivamente en 1815?",
    respuestas: ["Waterloo", "Austerlitz", "Leipzig", "Borodino"],
    correcta: 0,
  },
  {
    id: 83,
    dificultad: 9,
    categoria: "Geografía",
    enunciado: "¿Cuál es el punto más profundo de la corteza oceánica?",
    respuestas: [
      "Fosa de las Marianas",
      "Fosa de Puerto Rico",
      "Fosa de Java",
      "Fosa de Tonga",
    ],
    correcta: 0,
  },
  {
    id: 84,
    dificultad: 9,
    categoria: "Tecnología",
    enunciado:
      "¿Qué teorema establece que un sistema distribuido no puede garantizar a la vez consistencia, disponibilidad y tolerancia a particiones?",
    respuestas: [
      "Teorema CAP",
      "Teorema de Bayes",
      "Teorema de Nyquist",
      "Ley de Amdahl",
    ],
    correcta: 0,
  },
  {
    id: 85,
    dificultad: 9,
    categoria: "Literatura",
    enunciado: '¿Quién escribió "Pedro Páramo"?',
    respuestas: [
      "Juan Rulfo",
      "Alejo Carpentier",
      "José Donoso",
      "Miguel Ángel Asturias",
    ],
    correcta: 0,
  },
  {
    id: 86,
    dificultad: 9,
    categoria: "Ciencia",
    enunciado:
      "¿Qué enzima desenrolla la doble hélice de ADN durante la replicación?",
    respuestas: ["Helicasa", "Ligasa", "Primasa", "Topoisomerasa"],
    correcta: 0,
  },
  {
    id: 87,
    dificultad: 9,
    categoria: "Arte",
    enunciado: '¿Quién pintó "La escuela de Atenas"?',
    respuestas: ["Rafael Sanzio", "Leonardo da Vinci", "Tiziano", "Tintoretto"],
    correcta: 0,
  },
  {
    id: 88,
    dificultad: 9,
    categoria: "Geografía",
    enunciado:
      "¿Qué país africano nunca fue colonizado formalmente por potencias europeas (salvo ocupación italiana 1936-1941)?",
    respuestas: ["Etiopía", "Ghana", "Kenia", "Túnez"],
    correcta: 0,
  },
  {
    id: 89,
    dificultad: 9,
    categoria: "Historia",
    enunciado:
      "¿Cómo se llamaba el tratado de 1494 que repartió el Nuevo Mundo entre España y Portugal?",
    respuestas: [
      "Tratado de Tordesillas",
      "Tratado de Alcáçovas",
      "Tratado de Zaragoza",
      "Tratado de Utrecht",
    ],
    correcta: 0,
  },
  {
    id: 90,
    dificultad: 9,
    categoria: "Cultura General",
    enunciado: '¿Qué filósofo escribió "Ética a Nicómaco"?',
    respuestas: ["Aristóteles", "Platón", "Sócrates", "Epicuro"],
    correcta: 0,
  },

  // Dificultad 10 (10)
  {
    id: 91,
    dificultad: 10,
    categoria: "Ciencia",
    enunciado:
      "¿Qué teorema establece que toda ecuación polinómica no constante con coeficientes complejos tiene al menos una raíz compleja?",
    respuestas: [
      "Teorema fundamental del álgebra",
      "Teorema de Bayes",
      "Teorema de Rolle",
      "Lema de Zorn",
    ],
    correcta: 0,
  },
  {
    id: 92,
    dificultad: 10,
    categoria: "Historia",
    enunciado: "¿En qué año se firmó la Paz de Westfalia?",
    respuestas: ["1648", "1618", "1713", "1598"],
    correcta: 0,
  },
  {
    id: 93,
    dificultad: 10,
    categoria: "Ciencia",
    enunciado:
      "¿Qué paradoja en mecánica cuántica cuestiona la completitud de la descripción física mediante variables ocultas locales?",
    respuestas: [
      "Paradoja EPR",
      "Paradoja de Fermi",
      "Paradoja de Russell",
      "Paradoja de Simpson",
    ],
    correcta: 0,
  },
  {
    id: 94,
    dificultad: 10,
    categoria: "Geografía",
    enunciado:
      "¿Cuál es el único país del mundo cuyo nombre oficial no aparece en los sellos postales que emite?",
    respuestas: ["Reino Unido", "Suiza", "Ciudad del Vaticano", "Mónaco"],
    correcta: 0,
  },
  {
    id: 95,
    dificultad: 10,
    categoria: "Tecnología",
    enunciado:
      "¿Qué ataque criptográfico explota la estructura de grupos para resolver el logaritmo discreto en tiempo subexponencial en ciertos cuerpos?",
    respuestas: [
      "Index calculus",
      "Padding oracle",
      "Rainbow table",
      "Birthday attack",
    ],
    correcta: 0,
  },
  {
    id: 96,
    dificultad: 10,
    categoria: "Literatura",
    enunciado: '¿Qué autor escribió "En busca del tiempo perdido"?',
    respuestas: [
      "Marcel Proust",
      "James Joyce",
      "Robert Musil",
      "Samuel Beckett",
    ],
    correcta: 0,
  },
  {
    id: 97,
    dificultad: 10,
    categoria: "Historia",
    enunciado:
      "¿Qué dinastía gobernó China inmediatamente antes de la dinastía Qing?",
    respuestas: ["Ming", "Song", "Yuan", "Tang"],
    correcta: 0,
  },
  {
    id: 98,
    dificultad: 10,
    categoria: "Ciencia",
    enunciado:
      "¿Qué matemático demostró los teoremas de incompletitud en 1931?",
    respuestas: [
      "Kurt Gödel",
      "Alan Turing",
      "David Hilbert",
      "Bertrand Russell",
    ],
    correcta: 0,
  },
  {
    id: 99,
    dificultad: 10,
    categoria: "Arte",
    enunciado: '¿Qué compositor compuso "El clave bien temperado"?',
    respuestas: [
      "Johann Sebastian Bach",
      "George Frideric Handel",
      "Joseph Haydn",
      "Claudio Monteverdi",
    ],
    correcta: 0,
  },
  {
    id: 100,
    dificultad: 10,
    categoria: "Cultura General",
    enunciado:
      "¿Qué tratado de 1689 limitó el poder de la Corona inglesa y reforzó el Parlamento?",
    respuestas: [
      "Bill of Rights",
      "Carta Magna",
      "Acta de Unión",
      "Petición de Derechos",
    ],
    correcta: 0,
  },
];

module.exports = {
  async up(queryInterface) {
    const filasPreguntas = [];
    const filasRespuestas = [];

    for (let i = 0; i < PREGUNTAS.length; i++) {
      const p = PREGUNTAS[i];

      filasPreguntas.push({
        id_pregunta: p.id,
        enunciado: p.enunciado,
        dificultad: p.dificultad,
        categoria: p.categoria,
      });

      for (let j = 0; j < p.respuestas.length; j++) {
        filasRespuestas.push({
          id_pregunta: p.id,
          descripcion: p.respuestas[j],
          es_correcta: j === p.correcta,
        });
      }
    }

    await queryInterface.bulkInsert("preguntas", filasPreguntas);
    await queryInterface.bulkInsert("respuestas", filasRespuestas);
  },

  async down(queryInterface) {
    const ids = PREGUNTAS.map((p) => p.id);
    await queryInterface.bulkDelete("respuestas", { id_pregunta: ids });
    await queryInterface.bulkDelete("preguntas", { id_pregunta: ids });
  },
};

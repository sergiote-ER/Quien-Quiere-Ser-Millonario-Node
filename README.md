# ¿Quién Quiere Ser Millonario? — Backend y Cliente Web

Aplicación web del concurso **¿Quién Quiere Ser Millonario?** construida con **Node.js**, **Express**, **MySQL (Sequelize)** y un cliente **HTML/CSS/JS** servido como archivo estático. Incluye autenticación local (`argon2` + JWT), inicio de sesión con **Google**, mecánica de partida con comodines, ranking y panel de administración.

## Stack y alcance real

- **Servidor:** Node.js (ESM) + Express + CORS.
- **Base de datos:** MySQL mediante Sequelize (`database/Conexion.js`).
- **Autenticación:** correo/contraseña (`argon2` + JWT) y Google Sign-In (`google-auth-library`).
- **Frontend:** `public/index.html` y `config.js` (sin avatares ni fotos de perfil).
- **Fuera de este proyecto:** no incluye Redis, MongoDB, Socket.IO, chat en tiempo real ni Cloudinary.

## Estructura del proyecto

```text
├── app.js                     # Arranque del servidor
├── app/
│   └── server.js              # Clase Server (middlewares, COOP/COEP, rutas, puerto)
├── controllers/
│   ├── authController.js      # Registro, login y Google Sign-In
│   ├── userController.js      # Perfil, preguntas, respuestas, comodines, plantarse y ranking
│   └── adminController.js     # CRUD de preguntas y gestión de usuarios
├── database/
│   └── Conexion.js            # Conexión Sequelize y consultas SQL a MySQL
├── helpers/
│   ├── generate_jwt.js        # Generación de JWT
│   └── google-verify.js       # Verificación de idToken con google-auth-library
├── middlewares/
│   ├── validarJWT.js          # Validación de token
│   ├── userMiddleware.js      # Autorización de concursante
│   └── adminMiddleware.js     # Autorización de administrador
├── models/
│   └── Usuario.js             # Modelo de usuario (sin campo de avatar)
├── routes/
│   └── routes.js              # Definición de rutas bajo /api
└── public/
    └── index.html             # Interfaz del concursante y del administrador
```

## Variables de entorno (`.env`)

```env
PORT=9090
DB_URL=localhost
DB_PORT=3306
DB_DATABASE=qqsm
DB_USER=root
DB_PASSWORD=tu_password
DB_MAXCONNECTIONS=10
JWT_SECRET=tu_secreto_jwt
GOOGLE_CLIENT_ID=tu_client_id_de_google
```

## Instalación y ejecución

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:9090` (o el `PORT` configurado).

## Endpoints principales (`/api`)

### Autenticación

- `POST /api/registro` — Registro de concursante.
- `POST /api/login` — Inicio de sesión local.
- `POST /api/google` — Inicio de sesión o vinculación por correo con Google.

### Juego y concursante

- `GET /api/usuarios/pregunta` — Obtiene una pregunta y sus respuestas.
- `POST /api/usuarios/responder` — Evalúa la respuesta enviada.
- `POST /api/usuarios/comodin/50` — Aplica el comodín 50/50.
- `POST /api/usuarios/comodin/llamada` — Aplica el comodín de llamada.
- `POST /api/usuarios/comodin/publico` — Aplica el comodín del público.
- `POST /api/usuarios/plantar` — Suma el bote de la partida al `premio_acumulado` del usuario en MySQL.
- `GET /api/usuarios/ranking` — Consulta el ranking directamente en MySQL.
- `GET /api/:id`, `PUT /api/:id`, `DELETE /api/:id` — Consulta, actualización de nombre y baja del perfil.

### Administración

- `GET /api/admin/preguntas`, `POST /api/admin/preguntas`, `PUT /api/admin/preguntas/:id_pregunta`, `DELETE /api/admin/preguntas/:id_pregunta` — Gestión de preguntas.
- `GET /api/admin/usuarios`, `GET /api/admin/usuarios/:id`, `DELETE /api/admin/usuarios/:id` — Gestión de usuarios.

## Notas de funcionamiento

- El estado de la ronda en curso, el bote acumulado y los comodines usados se gestionan en el cliente (`localStorage`) hasta confirmar la retirada con `POST /api/usuarios/plantar`.
- La tabla `usuarios` no utiliza columna ni campo de avatar/foto.

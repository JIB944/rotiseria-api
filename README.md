# Rotisería online · API

API REST de una rotisería: publica el menú y permite que el administrador gestione los platos, con login por JWT.
Es el backend del trabajo final; el frontend está en [rotiseria-front](https://github.com/JIB944/rotiseria-front).

| | URL |
| --- | --- |
| API en producción | https://rotiseria-api.vercel.app |
| Estado de la API y de la base | https://rotiseria-api.vercel.app/api/health |
| Frontend | https://rotiseria-front.vercel.app |

## Tecnologías

- **Node.js + Express 5** con **TypeScript 6** (modo `strict`)
- **MongoDB Atlas** con **Mongoose**
- **Joi** para validar los datos que llegan
- **jsonwebtoken** para el login y **bcryptjs** para guardar la contraseña como hash
- **cors** restringido al frontend
- Despliegue en **Vercel**, con deploy automático desde `main` y Preview por pull request
- **ESLint** con reglas para TypeScript

## Arquitectura

Cada request recorre las mismas capas:

```
cors → express.json → conexión a la base → rutas → auth → validate → controlador → modelo → MongoDB
                                                                          ↘ errorHandler (si algo falla)
```

| Carpeta | Responsabilidad |
| --- | --- |
| `src/config` | Conexión a MongoDB, reutilizada entre requests |
| `src/models` | Modelos de Mongoose: `Categoria`, `Plato`, `Usuario` |
| `src/validations` | Esquemas Joi del login y de los platos |
| `src/middlewares` | `auth` (token), `validate` (Joi) y `errorHandler` (respuestas de error) |
| `src/utils` | Firma y verificación de tokens JWT |
| `src/controllers` | La lógica de cada endpoint |
| `src/routes` | Qué URL atiende cada controlador |
| `src/scripts` | Carga de datos de prueba y creación del administrador |

`src/app.ts` arma la aplicación (Vercel la usa directamente) y `server.ts` la pone a escuchar en local.

## Endpoints

Todas las rutas empiezan con `/api`. Las privadas requieren el encabezado `Authorization: Bearer <token>`.

| Método | Ruta | Acceso | Qué hace |
| --- | --- | --- | --- |
| GET | `/health` | Público | Estado de la API y de la base |
| GET | `/categorias` | Público | Categorías activas, ordenadas |
| GET | `/platos` | Público | Platos activos; filtros `?categoria=<id>` y `?dia=lun…dom` |
| GET | `/platos/:id` | Público | Un plato activo |
| POST | `/auth/login` | Público | Devuelve `{ token, usuario }` |
| GET | `/auth/me` | Privado | Datos del usuario del token |
| GET | `/platos/admin` | Privado | Todos los platos; filtro `?estado=activos\|inactivos\|todos` |
| POST | `/platos` | Privado | Alta |
| PUT | `/platos/:id` | Privado | Modificación |
| PATCH | `/platos/:id/disponible` | Privado | Marcar agotado o disponible |
| PATCH | `/platos/:id/activo` | Privado | **Baja lógica** (`false`) o restauración (`true`) |
| DELETE | `/platos/:id` | Privado | **Baja física** |

Los errores responden siempre con el mismo formato: `{ "error": "mensaje", "detalles": [...] }`, con código 400 (datos inválidos), 401 (sin token o token inválido), 404 (no encontrado) o 500.

### Baja lógica y baja física

- **Baja lógica**: el plato queda con `activo: false`. Deja de verse en el menú público pero sigue en la base y se puede restaurar.
- **Baja física**: el plato se borra de la base.
- No hay que confundirlas con `disponible: false`, que significa "agotado hoy": el plato sigue en el menú, marcado como agotado.

## Correr el proyecto en local

Requisitos: Node.js (LTS) y un cluster de MongoDB Atlas.

```bash
git clone https://github.com/JIB944/rotiseria-api.git
cd rotiseria-api
npm install
```

Crear un archivo `.env` a partir de `.env.example`:

| Variable | Para qué |
| --- | --- |
| `PORT` | Puerto local (3000) |
| `MONGODB_URI` | Cadena de conexión de MongoDB Atlas, con el nombre de la base `rotiseria` |
| `JWT_SECRET` | Clave larga y aleatoria para firmar los tokens |
| `JWT_EXPIRES_IN` | Duración de la sesión, por ejemplo `8h` |
| `CORS_ORIGIN` | Orígenes permitidos, separados por coma |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Datos del administrador que crea el script |

Después:

```bash
npm run seed          # carga 5 categorías y 17 platos de ejemplo
npm run crear-admin   # crea o actualiza el administrador
npm run dev           # http://localhost:3000/api/health
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Levanta la API y la reinicia al guardar |
| `npm run typecheck` | Revisa los tipos de TypeScript |
| `npm run lint` | Revisa el código con ESLint |
| `npm run seed` | Borra y vuelve a cargar los datos de ejemplo |
| `npm run crear-admin` | Crea el administrador con la contraseña hasheada |

## Pruebas con Postman

La colección está en [`docs/rotiseria-api.postman_collection.json`](docs/rotiseria-api.postman_collection.json): en Postman, **Import** y elegir el archivo.

- La variable `baseUrl` define contra qué API se prueba: `http://localhost:3000` o `https://rotiseria-api.vercel.app`.
- El request **Login** guarda el token automáticamente en la variable `token`, y la colección lo usa en todos los requests privados.
- El request **Crear plato** guarda el id del plato nuevo en `platoId`, para probar edición y bajas sobre él.

## Usuario de prueba

Las credenciales del administrador se entregan por el canal de la entrega, para no publicarlas en un repositorio público.

## Autor

Bacella Juan Ignacio · Proyecto Final Metodologías y Desarrollo Web
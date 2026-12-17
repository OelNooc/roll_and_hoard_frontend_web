# SKILL: roll-and-hoard-api

Guía de integración con la API de Roll & Hoard (backend). Contiene todo lo necesario para conectarse desde un frontend u otro cliente: base URL, autenticación, endpoints, variables de entorno, ejecución local y notas de CORS para pruebas locales.

## 1. Base URL

Desarrollo local: `http://localhost:3000` (puerto configurable con `PORT`).

La aplicación Express monta las rutas sin prefixo de versión global (no hay `/api/v1`).

## 2. Autenticación

La autenticación se basa en **Supabase Auth (JWT)**.

1. El cliente llama a `POST /auth/login` con `{ email, password }`.
2. Si las credenciales son válidas, el endpoint devuelve el `access_token` (JWT firmado por Supabase).
3. En los endpoints protegidos, el cliente envía el token en la cabecera:

```
Authorization: Bearer <access_token>
Content-Type: application/json
```

4. El backend valida la firma del JWT contra los JWKS de Supabase (`SUPABASE_JWKS_URL`) y extrae el `sub` (ID de usuario) y, si está presente, el email.

Rate limiting en `POST /auth/login`: hasta 10 requests por IP+email y 20 por IP por minuto.

Los errores siempre tienen el cuerpo `{ "error": "<mensaje>" }` con el código HTTP correspondiente (400, 401, 404, 500, …).

## 3. Endpoints

### Autenticación (público)

| Método | Endpoint | Descripción | Auth |
|---|---|---|---|
| POST | `/auth/login` | Inicia sesión con email y contraseña; devuelve `access_token` | No |

### Públicos (sin auth)

| Método | Endpoint | Descripción | Auth |
|---|---|---|---|
| GET | `/health` | Salud del servicio | No |
| GET | `/categories` | Categorías disponibles | No |
| GET | `/games` | Catálogo paginado (`?page=1&limit=20`, máximo 20) | No |
| GET | `/games/:id` | Detalle de un juego con sus categorías | No |
| GET | `/games/:id/categories` | Categorías de un juego | No |
| GET | `/users/:username` | Perfil público de un usuario | No |

### Usuarios (autenticados, `Authorization: Bearer <token>`)

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/me` | Perfil del usuario autenticado |
| PATCH | `/me` | Actualizar perfil |
| DELETE | `/me` | Programar eliminación de cuenta |

### Biblioteca y wishlist (autenticados)

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/me/games` | Juegos de la biblioteca del usuario |
| POST | `/me/games` | Agregar un juego a la biblioteca |
| PATCH | `/me/games/:gameId` | Actualizar un juego de la biblioteca |
| DELETE | `/me/games/:gameId` | Eliminar un juego de la biblioteca |
| GET | `/me/wishlist` | Wishlist del usuario |
| POST | `/me/wishlist` | Agregar un juego a la wishlist |
| DELETE | `/me/wishlist/:gameId` | Eliminar un juego de la wishlist |

### Juegos (autenticados)

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/games` | Crear juego en el catálogo |
| PATCH | `/games/:id` | Actualizar juego parcialmente |
| DELETE | `/games/:id` | Eliminar juego |

### Categorías (autenticados)

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/categories` | Crear categoría, o devolver la existente si ya hay una con ese nombre (sin distinguir mayúsculas) |

### Estadísticas y administración (autenticados)

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/me/stats` | Estadísticas del usuario |
| DELETE | `/admin/games/:id` | Eliminar juego (solo usuarios en `ADMIN_USER_IDS`) |

> Nota: `POST /me/games` requiere un `gameId` que exista en `public.games` (clave foránea `user_games_game_id_fkey`).

## 4. Ejemplos (curl)

Login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"usuario@ejemplo.com","password":"contraseña"}'
```

Catálogo público (paginado):

```bash
curl "http://localhost:3000/games?page=1&limit=20"
```

Perfil propio (requiere token):

```bash
curl http://localhost:3000/me \
  -H "Authorization: Bearer <access_token>"
```

Agregar juego a la biblioteca:

```bash
curl -X POST http://localhost:3000/me/games \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <access_token>" \
  -d '{"gameId":"3b403a32-fbd4-4324-bb38-280d478d795f"}'
```

## 5. Ejecutar localmente

1. `npm install`
2. Copiar `.env.example` a `.env` y completar los valores de Supabase (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `SUPABASE_JWKS_URL`).
3. `npm run dev` — arranca con `ts-node-dev` en `http://localhost:3000` (o el `PORT` definido).
4. `npm run build` — compila TypeScript a `dist/`.
5. `npm test` — unit tests; `npm run test:integration` — integration tests. Los E2E no se ejecutan automáticamente (`npm run test:e2e` requiere credenciales de prueba).

## 6. Variables de entorno

| Variable | Descripción | Obligatoria |
|---|---|---|
| `NODE_ENV` | `development`, `test` o `production` | No (default `development`) |
| `PORT` | Puerto del servidor | No (default `3000`) |
| `SUPABASE_URL` | URL del proyecto Supabase | Sí |
| `SUPABASE_PUBLISHABLE_KEY` | Anon/public key de Supabase | Sí |
| `SUPABASE_SECRET_KEY` | Service role key (solo backend) | Sí |
| `SUPABASE_JWKS_URL` | URL de JWKS para validar JWT | Sí |
| `SUPABASE_ISSUER` | Emisor del JWT | No |
| `SUPABASE_AUDIENCE` | Audiencia del JWT | No |
| `CORS_ORIGIN` | Origen(es) permitidos en CORS | No (default `*`) |
| `ADMIN_USER_IDS` | IDs de administradores, separados por coma | No |
| `RATE_LIMIT_WINDOW_MS` | Ventana de rate limit en ms | No (default `60000`) |
| `RATE_LIMIT_MAX` | Máximo de requests por ventana | No (default `10`) |

> Nunca commitear `.env` ni compartir `SUPABASE_SECRET_KEY`. Véase `.env.example` como plantilla (sin secretos).

## 7. CORS (listo para pruebas locales con frontend)

La API ya tiene CORS configurado en `src/app/server.ts`, registrado como middleware antes de las rutas:

- `Access-Control-Allow-Origin`: `process.env.CORS_ORIGIN ?? '*'` → por defecto permite cualquier origen, ideal para probar con un frontend local (Vite, React, Android emulator, etc.).
- `Access-Control-Allow-Methods`: `GET, POST, PATCH, DELETE, OPTIONS`.
- `Access-Control-Allow-Headers`: `Content-Type, Authorization`.
- Las preflight `OPTIONS` responden `204 No Content` antes de alcanzar las rutas.

Para restringir el origen cuando el frontend tenga uno fijo, definir `CORS_ORIGIN=http://localhost:5173` en `.env`. Como la autenticación viaja por cabecera `Authorization: Bearer` (no por cookies), `Access-Control-Allow-Origin: *` no limita el envío del token.

## 8. Colección Postman

El repositorio incluye `Roll & Hoard API.postman_collection.json` con los endpoints ya configurados. Importarlo en Postman permite probar la API rápidamente.

## 9. Documentación relacionada

- `skills/supabase.md` — esquema de base de datos (`public.*`) y políticas RLS.
- `README.md` — arquitectura, estado de implementación y catálogo de endpoints.

# Ludoteca (nombre provisorio)

Frontend web para consumir la API de juegos de mesa.

## Tecnologías
React + TypeScript, Vite, Tailwind CSS v4, React Router, `fetch` nativo. Fuentes: Google Fonts.

## Cómo ejecutar
Requiere Node.js 22.12 o superior.

    npm install
    cp .env.example .env.local   # ajustar VITE_API_URL
    npm run dev
    npm run build

## Estructura
    src/
      components/layout/   NavHeader, Footer, Layout, Logo, Page (comunes)
      components/home/     Hero
      pages/               Inicio, Juegos, Acceso, MiCuenta, EnConstruccion
      context/             AuthContext (sesión simulada)
      lib/api.ts           cliente HTTP

## Estado actual
- Layout común con NavHeader y Footer en todas las páginas.
- NavHeader cambia a "Mi cuenta" con sesión activa.
- Hero y bloque de características en Inicio.
- `/mi-cuenta` redirige a `/acceso` sin sesión (solo UX; la autorización real va en la API).
- La sesión es simulada y se pierde al recargar.
- El cliente API existe, pero ninguna página lo usa todavía.

## Siguientes pasos (próximo desarrollo)
1. Documentar el contrato de la API en `.claude/skills/api/SKILL.md`.
2. Autenticación real: formularios de login y registro, persistencia de sesión, logout.
3. Página Juegos: listado desde la API con estados de carga, error y vacío.

## Futuros pasos (todo lo que falta)
- Detalle de juego, búsqueda, filtros y paginación.
- Mi cuenta: perfil y colección (agregar y quitar juegos).
- Recuperación de contraseña.
- Nombre, logo y favicon definitivos.
- Footer: páginas reales, íconos sociales y badges oficiales; gestión de cookies.
- Menú móvil (hoy los enlaces se ajustan en varias líneas).
- Accesibilidad: auditoría y enlace "saltar al contenido".
- Pruebas unitarias/integración (Vitest + Testing Library) y E2E (Playwright).
- Linter, CI y despliegue (con redirección de rutas a `index.html`).

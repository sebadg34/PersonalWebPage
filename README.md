# PersonalWebPage (Nuxt 3)

Base para tu sitio personal con:
- Home de estilo simple y lista de posts.
- Página `/about` editable.
- Panel `/admin` para crear/editar/borrar posts (persistencia en `localStorage`) y subir logo/imagen/links.
- Login con usuario y contraseña (configurable vía env).

## Requisitos
- Node.js 20.19+ (LTS recomendado).

## Instalación
```bash
npm install
npm run dev   # http://localhost:3000
```
Variables de entorno (crea `.env`):
```
NUXT_ADMIN_USERNAME=admin
NUXT_ADMIN_PASSWORD=coloca-una-clave
```

## Pasos para desarrollar y levantar
1) Instala Node 20.19+ (LTS).  
2) Entra al proyecto: `cd PersonalWebPage`.  
3) Instala dependencias: `npm install`.  
4) Crea `.env` copiando `.env.example` y define `NUXT_ADMIN_USERNAME` y `NUXT_ADMIN_PASSWORD`.  
5) Levanta en modo dev: `npm run dev` y abre `http://localhost:3000`.  
6) Admin: ve a `/admin`, ingresa usuario y contraseña y gestiona posts.  
7) Build producción SSR: `npm run build` y luego `npm run preview` o `node .output/server/index.mjs`.  
8) Site estático (solo si no necesitas SSR): `npm run generate` → sirve la carpeta `dist`.

Importante:
- No ejecutes `node .nuxt/dist/server/server.mjs`.
- Ese archivo es interno de Nuxt y puede lanzar `ERR_PACKAGE_IMPORT_NOT_DEFINED`.

## Estructura breve
- `pages/index.vue`: home + cards de posts.
- `pages/about.vue`: texto de presentación.
- `pages/admin/index.vue`: CRUD y login.
- `composables/usePosts.ts`: estado + persistencia en `localStorage`.
- `composables/useAuth.ts`: login comparando contra `runtimeConfig.public`.
- `assets/css/main.css`: tema claro y formal.

## Cómo funciona el admin
1) Visita `/admin`, ingresa usuario y contraseña (env).  
2) Completa título y descripción (requeridos). Opcional: imagen, logo, links.  
3) Publica, edita o elimina. Todo se guarda en `localStorage` (login de demo del lado frontend).

## Conectar con ASP.NET Core (tu stack habitual)
- Expón tu API (REST/Minimal APIs) en `https://localhost:5001`.
- Usa `useFetch`/`$fetch` en Nuxt para consumir endpoints (ej. `await $fetch('/api/posts')`).
- Para auth, emite cookies HttpOnly desde ASP.NET Core (`SameSite=None; Secure`) y valida en middleware en Nuxt.
- Genera tipos desde OpenAPI: `npx openapi-typescript http://localhost:5001/swagger/v1/swagger.json -o types/api.d.ts`.

## Puente de Vue 2/3 a Nuxt 3
- Componentes SFC y composición son iguales; Nuxt añade:
  - `pages/` -> routing automático (no `vue-router` manual).
  - `useState`, `useFetch`, `useAsyncData` -> stores reactivos por key, con soporte SSR.
  - `app.vue` -> layout raíz; `app.config.ts` para metadatos globales.
  - `runtimeConfig` -> variables de entorno seguras (privadas y públicas).
  - `server/` -> API routes opcionales (Nitro) si quieres full-stack sin ASP.NET Core.
- Vue 2 → Vue 3: quita Options API si quieres, o mezcla. En Nuxt puedes usar `<script setup>` y composables.
- Reemplaza `this.$axios` por `$fetch/useFetch`; maneja errores con `try/catch` o `onError`.

## Siguientes pasos
- Sustituir persistencia local por tu API real.
- Añadir auth real (JWT/cookies) y middleware que consulte tu backend.
- Desplegar: `npm run generate` (estático) o `npm run build && node .output/server/index.mjs` (SSR).

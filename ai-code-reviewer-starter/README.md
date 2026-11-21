# AI Code Reviewer — Starter del bootcamp

## Iniciar
1. `npm install` (genera `package-lock.json`; súbelo al repositorio).
2. Copia `.env.example` a `.env.local`.
3. En una terminal, configura `GEMINI_API_KEY` en el entorno y ejecuta `npm run api`.
4. En otra terminal, ejecuta `npm run dev`.
5. `npm test` y `npm run build`

## Integración IA
La aplicación envía `POST /api/review` al backend local. Vite reenvía esa ruta a `http://127.0.0.1:3001`; el backend llama al modelo y requiere `GEMINI_API_KEY` en su entorno. No guardes esa clave en variables `VITE_`, `.env.local` ni en el código del navegador.

Para usar otro servicio, configura `VITE_REVIEW_API_URL` con la URL completa de su endpoint POST y reinicia Vite. Si no se configura esa variable, la aplicación conserva el **modo simulador**.

**Seguridad:** toda variable `VITE_` queda incluida en el frontend público. Nunca colocar claves del proveedor ni secretos en `.env.local` con prefijo `VITE_`. El proxy de IA pertenece al docente. Enviar solo código de ejemplo o autorizado.

## Publicación
`npm run build` genera `dist/`. Subir **el contenido** de `dist/` a la raíz del bucket S3 autorizado. S3 solo sirve frontend; para analizar con IA real hace falta que el endpoint HTTPS esté disponible y permita solicitudes CORS desde el sitio publicado. El website endpoint de S3 usa HTTP; CloudFront puede aportar HTTPS si está autorizado.

## CI
El workflow se entrega en `ci.yml`; este starter utiliza `npm install` en CI hasta generar y versionar `package-lock.json`. Después se recomienda cambiar a `npm ci` para instalaciones reproducibles.

## Desafíos
1. Mostrar mensaje cuando no existan hallazgos.
2. Diferenciar visualmente warning/error/info.
3. Publicar v1 y v2 en S3.
4. Provocar y reparar un fallo de CI.

# AI Code Reviewer — Starter del bootcamp

## Iniciar
1. `npm install` (genera `package-lock.json`; súbelo al repositorio).
2. `npm run dev`
3. `npm test` y `npm run build`

## Integración IA
Por defecto, la aplicación funciona en **modo simulador** y NO llama a un modelo real. Para utilizar el servicio HTTPS del docente, copia `.env.example` a `.env.local` y configura `VITE_REVIEW_API_URL` con la URL **completa** del endpoint POST. Reinicia Vite.

**Seguridad:** toda variable `VITE_` queda incluida en el frontend público. Nunca colocar claves del proveedor ni secretos en `.env.local` con prefijo `VITE_`. El proxy de IA pertenece al docente. Enviar solo código de ejemplo o autorizado.

## Publicación
`npm run build` genera `dist/`. Subir **el contenido** de `dist/` a la raíz del bucket S3 autorizado. S3 solo sirve frontend; para analizar con IA real hace falta que el endpoint HTTPS esté disponible y tenga CORS correcto. El website endpoint de S3 usa HTTP; CloudFront puede aportar HTTPS si está autorizado.

## CI
El workflow se entrega en `ci.yml`; este starter utiliza `npm install` en CI hasta generar y versionar `package-lock.json`. Después se recomienda cambiar a `npm ci` para instalaciones reproducibles.

## Desafíos
1. Mostrar mensaje cuando no existan hallazgos.
2. Diferenciar visualmente warning/error/info.
3. Publicar v1 y v2 en S3.
4. Provocar y reparar un fallo de CI.

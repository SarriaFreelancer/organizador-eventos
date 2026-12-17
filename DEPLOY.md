# Despliegue (sitio estático)

La landing no necesita un proceso Node: `npm run build` genera `dist/` y solo hay que servirlo.
Un 502 / Bad Gateway significa que el proxy apunta a un puerto sin nada escuchando.

## Con Docker (Coolify, Dokploy, VPS, etc.)
1. Copia `Dockerfile`, `nginx.conf` y `.dockerignore` a la raíz del repositorio.
2. En la plataforma elige build con Dockerfile. Puerto interno del contenedor: **80**.
3. Dominio: lovelyevents.sarriatech.tech apuntando a ese servicio.

## Sin Docker
`npm ci && npm run build` y sirve la carpeta `dist/` con la raíz del sitio apuntando a ella (fallback a `index.html`).

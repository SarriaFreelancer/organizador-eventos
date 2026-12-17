# M.A Lovely Events — landing page

Stack: Vite + JavaScript modular (sin framework). Una función por sección en `src/components/`.

    npm install
    npm run dev      # desarrollo
    npm run build    # genera /dist listo para publicar

## Lo que debes configurar
Todo en `src/config/site.js`: correo, teléfono, número de WhatsApp (formato `14160000000`), redes sociales y `form.endpoint` (URL del backend que recibirá el POST JSON del formulario). Los datos y redes vacíos se ocultan automáticamente. WhatsApp está configurado con el número +1 204 872 8091.

## Contenido
`src/data/content.js`: servicios, galería, textos. Los testimonios son PLACEHOLDER (marcados en pantalla) hasta tener opiniones reales.
Fotos: se cargan desde Unsplash (licencia libre) con tamaños responsivos; las dos fotos de portada/ambiente son tus imágenes de referencia en `public/img/`. Para producción, reemplaza por fotos propias de la empresa.
Cambia `site.url` y el dominio en `index.html` (SEO).

# SDS – Silvio Darío Saleh | Productor Asesor de Seguros

Sitio web estático, moderno y responsive para **SDS – Silvio Darío Saleh, Productor Asesor de Seguros (MP No 95.890)**.

Diseñado para transmitir confianza, profesionalismo y respaldo, presentar las distintas categorías de seguros y facilitar consultas y solicitudes de cotización directamente por WhatsApp (`+543515740101`).

## Estructura del proyecto

```text
SDS/
├── index.html                      # Página principal semántica y SEO
├── favicon.svg                     # Favicon vectorial SDS
├── robots.txt                      # Configuración para buscadores
├── sitemap.xml                     # Mapa del sitio
├── README.md                       # Documentación y guía de despliegue
├── css/
│   └── styles.css                  # Estilos, variables de diseño y responsive
├── js/
│   ├── seguros-data.js             # Catálogo de categorías, coberturas y mensajes WhatsApp
│   └── main.js                     # Renderizado del catálogo, modal, menú móvil y formulario
└── assets/
    └── img/
        ├── sds-emblem.svg          # Emblema institucional SDS
        ├── hero-proteccion.jpg     # Imagen principal de portada
        └── categorias/             # Imágenes de las 8 categorías de seguros
            ├── vehiculos.jpg
            ├── hogar.jpg
            ├── vida.jpg
            ├── comercios.jpg
            ├── agro.svg
            ├── industria.svg
            ├── tecnologia.jpg
            └── otros.svg
```

## Cómo ejecutar localmente

Al ser un sitio **100% estático** (HTML, CSS y JavaScript puro, sin dependencias ni paso de compilación), podés probarlo de cualquiera de estas maneras:

1. **Con Python (recomendado):**
   ```bash
   python -m http.server 8080
   ```
   Luego abrí `http://localhost:8080` en tu navegador.

2. **Con Node.js (`npx serve`):**
   ```bash
   npx serve .
   ```

3. **Directamente desde el archivo:**
   Abrí `index.html` con doble clic en tu navegador.

## Cómo publicar en GitHub Pages (gratis)

Todas las rutas del sitio son relativas (`./`), por lo que funciona sin configuración adicional tanto en un dominio raíz (`usuario.github.io`) como en un repositorio de proyecto (`usuario.github.io/sds`).

1. Creá un repositorio en GitHub y subí todos los archivos de la carpeta `SDS` a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Sitio web SDS - Productor Asesor de Seguros"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```
2. En GitHub, ingresá a **Settings > Pages**.
3. En **Source**, seleccioná **Deploy from a branch**.
4. Elegí la rama `main` y la carpeta `/ (root)`, y presioná **Save**.
5. En pocos minutos el sitio quedará publicado en la URL provista por GitHub Pages.

## Cómo actualizar imágenes o textos del catálogo

- Para **reemplazar la imagen** de una categoría, sustituí el archivo correspondiente en `assets/img/categorias/` manteniendo el mismo nombre, o actualizá la propiedad `imagen` en `js/seguros-data.js`.
- Para **editar descripciones o coberturas**, modificá `js/seguros-data.js` sin necesidad de tocar `js/main.js` ni `index.html`.

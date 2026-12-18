# Mi Amor

Una carta interactiva para Mariannys. Es un sitio estático hecho con Vite, React, TypeScript y Motion, sin backend ni analíticas.

## Correrlo

Necesitas tener Node 20 o más nuevo.

```bash
npm install
npm run dev        # abre http://localhost:5173
```

Para verlo en tu celular o tu tablet, conéctalos al mismo wifi que la PC y abre la dirección `Network:` que aparece en la terminal (por ejemplo `http://192.168.1.20:5173`).

## Editar el texto

Todo lo que se lee en pantalla está en **`src/content/historia.es.ts`**:

- Cada pantalla es una lista de una o dos frases: `['Primera frase.', 'Segunda frase.']`.
- Si escribes `*así*`, esa parte sale en cursiva y en color.
- `fotos: N` es la cantidad de huecos de foto que tiene ese capítulo.

La fecha del contador, el nombre y el texto que se ve al compartir el enlace están en **`src/content/config.ts`**.

Tu carta original está guardada sin cambios en `content/carta.md`.

## Agregar fotos

1. Copia las fotos en la carpeta **`fotos-originales/`**. Sirven JPG, PNG o WebP. Esta carpeta no se publica en internet.
2. Corre `npm run photos`. El script hace esto:
   - endereza las fotos del iPhone;
   - les quita los metadatos, incluida la ubicación GPS;
   - crea versiones livianas (AVIF y WebP en 480, 800, 1200 y 1920 px);
   - actualiza `src/content/photos.json`;
   - te muestra cuántas fotos tiene cada capítulo y cuántas faltan.
3. Abre `src/content/photos.json` y, en cada foto, ajusta estos campos:
   - `section`: el capítulo donde va. Puede ser `apareces`, `noche`, `pena`, `luz`, `orgullo`, `prueba` o `galeria`. Si pones `oculta`, la foto no aparece en ninguna parte.
   - `caption`: el texto debajo de la polaroid. Es opcional.
   - `alt`: una descripción corta de la foto.
   - `focalPoint`: qué parte de la foto no se debe recortar. `"50% 30%"` significa centro horizontal y un poco arriba.
   - `og`: ponle `true` a una sola foto para que sea la vista previa en WhatsApp. Después vuelve a correr `npm run photos`.
4. Si vuelves a correr `npm run photos`, se conserva todo lo que editaste.

Los huecos sin foto muestran un marco que dice "tu foto aquí". Si a un capítulo le asignas más fotos de las que caben, las que sobran pasan a la galería.

Si una foto es `.HEIC`, en el iPhone ve a Ajustes › Cámara › Formatos y elige "Más compatible", o expórtala como JPG.

## Verificar

```bash
npm run build
npx vite preview --port 4173          # en una terminal
npm run shots                         # en otra: capturas en celular, tablet, laptop y PC → shots/
npm run shots -- --only=iphone13      # una sola pantalla
npm run shots -- --reduced            # con movimiento reducido
```

`npm run shots` también te avisa si en alguna pantalla aparece scroll horizontal o hay errores en la consola.

## Publicar (GitHub Pages)

La página está en **https://daniel-alvarado-0108.github.io/luz-add488/**

Se publica sola: cada vez que subes un cambio a `main`, GitHub la vuelve a construir (pestaña **Actions** del repo, tarda 1–2 minutos).

```bash
git add -A
git commit -m "Ajusto textos"
git push
```

- Si cambias el nombre del repo, cambia también `siteUrl` en `src/content/config.ts` (sin la barra final). WhatsApp la usa para la imagen de vista previa.
- Pruébalo antes de mandárselo: abre la URL en tu celular y comparte el enlace contigo mismo por WhatsApp para ver la vista previa.

Privacidad: la página tiene `noindex`, así que los buscadores no la muestran, y nada enlaza hacia ella. Pero el repositorio es **público**: cualquiera que entre a tu perfil de GitHub puede ver el código y las fotos optimizadas. Las fotos originales (`fotos-originales/`, `img/`) y las marcadas como `oculta` nunca se suben. Cualquiera que tenga el enlace puede abrir la página, así que compártelo solo con ella.

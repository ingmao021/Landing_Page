# Mao English Blog

Landing page del blog en inglés de **Anderson Mauricio Ordoñez Zuñiga (Mao)**.

- **Evidencia:** GA4-240202501-AA1-EV03 · Blog (Guía 04 · English Level 6)
- **Programa:** SENA · Análisis y Desarrollo de Software
- **Tecnologías:** Vite, Tailwind CSS v4 y JavaScript (sin frameworks)

## Características

- 6 posts: 4 personales y 2 obligatorios (*Critical Thinking & Media Literacy* y *Crime & Punishment*).
- Nav fijo que no desaparece al desplazar la página, con efecto **blur** (vidrio) y subrayado animado en hover.
- El enlace del nav se marca solo según la sección visible.
- Menú responsive para celular.
- Filtro de posts: *All*, *Personal* y *Critical topics*.
- Barra de progreso de lectura, botón para volver arriba y animaciones al hacer scroll.
- Cada post tiene un recuadro de vocabulario nuevo (inglés · español).
- Solo modo claro. Títulos en azul oscuro, texto en negro y fuente **Open Sans**.

## Requisitos

- **Node.js 20.19 o superior** (o 22.12+). Para ver tu versión: `node -v`
- npm (viene con Node.js)

## Cómo correrlo

```bash
# 1. Entra a la carpeta del proyecto
cd mao-english-blog

# 2. Instala las dependencias (solo la primera vez)
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

Abre en el navegador la dirección que aparece en la terminal, normalmente `http://localhost:5173`.

### Otros comandos

| Comando           | Qué hace                                                    |
| ----------------- | ----------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga automática               |
| `npm run build`   | Genera la versión final optimizada en la carpeta `dist/`    |
| `npm run preview` | Muestra localmente cómo quedó el build de `dist/`           |

## Estructura

```
mao-english-blog/
├── index.html            # Estructura de la página (nav, hero, about, posts, footer)
├── package.json          # Dependencias y scripts
├── vite.config.js        # Configuración de Vite + plugin de Tailwind
├── public/
│   └── favicon.svg       # Ícono de la pestaña
└── src/
    ├── main.js           # Lógica: render de posts, filtro, menú, efectos de scroll
    ├── style.css         # Tailwind + tema (colores, fuente) y estilos propios
    └── data/
        └── posts.js      # ✏️ TEXTOS DE LOS POSTS (edita aquí)
```

## Cómo editar los posts

Todo el contenido está en `src/data/posts.js`. Cada post tiene:

- `title`: título del post
- `excerpt`: resumen corto que aparece en la tarjeta
- `content`: párrafos (`{ type: 'p', text: '...' }`) o listas (`{ type: 'list', items: [...] }`)
- `vocabulary`: pares `['palabra en inglés', 'traducción']`

Para agregar el **Post 7 (opcional)**, copia uno de los objetos, cambia `id: 'post-7'` y `number: 7`, y ponle `type: 'personal'`. Aparecerá automáticamente en las tarjetas y en el listado.

Los datos de la sección *About me* están al inicio de `src/main.js` (constante `facts`).

## Publicarlo para obtener la URL (opcional)

La evidencia pide entregar un documento con la URL del blog. Cuando quieras publicarlo:

1. Ejecuta `npm run build`. Se crea la carpeta `dist/`.
2. Sube **el contenido de `dist/`** a un hosting gratuito. Por ejemplo:
   - **Netlify Drop** (https://app.netlify.com/drop): arrastra la carpeta `dist/` y te da una URL.
   - **Vercel** o **GitHub Pages**: conecta el repositorio y usa `npm run build` como comando y `dist` como carpeta de salida.
3. Copia la URL en un documento de Word o PDF y súbelo en el espacio **Blog. GA4-240202501-AA1-EV03**.

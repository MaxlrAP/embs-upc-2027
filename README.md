# IEEE EMBS UPC · Plan de trabajo 2027

Página de campaña (versión glassmorphism clara con carrusel). Hecha con **Astro** + **Tailwind CSS** (Tailwind Cascading Style Sheets), lista para publicar en **Vercel**.

## Requisitos
- Node.js 22 o superior

## Comandos
```bash
npm install      # instala dependencias
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera la versión final en dist/
npm run preview  # revisa la versión final
```

## Dónde editar
| Qué | Archivo |
|---|---|
| Todos los textos, metas, eventos, equipo, enlaces | `src/data/contenido.ts` |
| Fecha y enlace de votación | `sitio.fechaVotacion` y `sitio.enlaceVotacion` en `contenido.ts` |
| Colores, vidrio (glass), fuentes | `src/styles/global.css` (bloque `@theme` y utilidades) |
| Portada | `src/components/Inicio.astro` |
| Tarjetas de propuestas | `propuestas` en `src/data/contenido.ts` |
| Fotos | `src/assets/fotos/` |
| Elementos 3D de fondo (ADN, molécula, ECG) | `src/assets/deco/` |

### Agregar la foto de un integrante
1. Copia la foto a `src/assets/fotos/` (por ejemplo `carla.jpg`).
2. En `contenido.ts`: `import carla from '../assets/fotos/carla.jpg';` y en su entrada de `equipo` pon `foto: carla`.
Sin foto se muestran sus iniciales. Astro convierte las fotos a WebP (Web Picture) y las reduce solo.

## Publicar en Vercel
1. Sube esta carpeta a un repositorio de GitHub (sin `node_modules` ni `dist`).
2. En vercel.com → *Add New → Project* → importa el repositorio. Vercel detecta Astro solo; no hay que configurar nada.
3. Cada `git push` vuelve a publicar la página.

Fotos: Unsplash y Pexels (licencias gratuitas).
Designed by Alejandro Pari - Maxl · [GitHub @MaxlrAP](https://github.com/MaxlrAP)

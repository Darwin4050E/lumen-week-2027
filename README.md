# Lumen Week 2027

Landing page del evento **Lumen Week 2027**: cinco días de charlas, talleres, feria de capítulos y hackathon en Guayaquil, con sedes en ESPOL, UCSG y Ecotec.

- **Fechas:** 23 al 27 de febrero de 2027
- **Lema:** "La luz conecta, mueve y transforma."

## Tecnologías

- [Astro](https://astro.build/) 7
- [Tailwind CSS](https://tailwindcss.com/) 4 (con el plugin de Vite)
- TypeScript en modo estricto
- Tipografía Poppins alojada localmente

## Requisitos

- Node.js y npm

## Cómo empezar

```bash
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:4321`.

## Comandos

| Comando           | Qué hace                                         |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Inicia el servidor de desarrollo                 |
| `npm run check`   | Revisa los tipos con `astro check`               |
| `npm run build`   | Revisa los tipos y genera el sitio en `dist/`    |
| `npm run preview` | Muestra la versión compilada de forma local      |

## Estructura del proyecto

```text
├── docs/                  Documentación de diseño (DESIGN_TOKENS.md)
├── public/fonts/          Fuentes Poppins
└── src/
    ├── assets/            Logo, mascota Lumi, aliados e íconos SVG
    ├── components/        Componentes reutilizables
    │   └── sections/      Secciones de la página
    ├── data/              Contenido del evento (agenda, talleres, FAQ, etc.)
    ├── layouts/           Plantilla base de la página
    ├── pages/             Páginas del sitio (index.astro)
    └── styles/            Estilos globales
```

## Secciones de la página

Inicio, Acerca, Conferencias, Talleres, Speakers, Hackathon, Clubes, Patrocinadores, Inscripción y Preguntas frecuentes.

Para cambiar el contenido, edita los archivos de `src/data/`.

## Diseño

Los colores, la tipografía, el uso del logo y el tono editorial están en [`docs/DESIGN_TOKENS.md`](docs/DESIGN_TOKENS.md). Sigue ese documento al agregar o cambiar elementos visuales.

## Estado

El formulario de inscripción todavía no está conectado a ningún servicio (`action="#"`).

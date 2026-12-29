# Karina Mussa & Asociados

Sitio web hecho con [Astro](https://astro.build).

## Verlo en la computadora

Hace falta Node 22.12 o más nuevo.

```sh
npm install     # solo la primera vez
npm run dev     # deja el sitio en http://127.0.0.1:5510
```

Los cambios se ven al guardar. Para generar la versión que se publica, en la carpeta `dist/`:

```sh
npm run build
npm run preview # para revisarla antes de publicar
```

## Estructura

- `src/pages/`: una página por archivo, según `sitemap.md`
- `src/layouts/`: la base común de las páginas (encabezado, pie y formulario)
- `src/components/`: las partes que se repiten
- `src/data/`: WhatsApp y zonas (`contacto.ts`), las seis situaciones y las preguntas
- `src/styles/estilos.css`: colores, tipografías y diseño
- `src/assets/fuentes/`: tipografías de la marca, configuradas en `astro.config.mjs`
- `src/assets/fotos/`: fotos. Astro genera los tamaños para celular y computadora
- `public/`: logos e íconos

## Antes de publicar

- Revisar con Karina lo marcado como `CONFIRMAR CON KARINA` en `src/pages/`.
- Mantener los créditos de las fotos (`src/pages/creditos.astro` y pie de página).
- Las direcciones suponen que el sitio está en la raíz del dominio. Si va en una subcarpeta, hay que configurar `base` en Astro y ajustar los enlaces.

## Versión de Astro

Está fijada en la 7.3 porque las siguientes piden una versión de Node más nueva (22.23.4 o superior).

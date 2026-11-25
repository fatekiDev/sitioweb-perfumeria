# Aura Lux · Propuesta de sitio web

Demo de tienda online preparada para presentarle a **Aura Lux**
([@aura.lux.cl](https://www.instagram.com/aura.lux.cl/)): perfumes árabes, de
diseñador y de nicho, y accesorios. Es una **propuesta**, no el sitio oficial de la
tienda (por eso lleva `noindex`).

- **Identidad:** recreada a partir de su logo e Instagram. Negro de fondo, dorado del monograma "AL", rosa malva del nombre y el fucsia de su fachada.
- **Tipografías:** Pinyon Script para el monograma, Cinzel para "AURA LUX", Cormorant Garamond para los títulos y Manrope para el texto.

Antes de publicarla, confirma con la tienda los datos marcados como
`por confirmar` en `src/data/site.js`: WhatsApp, dirección, horario y monto de
envío gratis. También reemplaza las reseñas de ejemplo, los precios y las fotos
de referencia por los de la tienda.

> La versión genérica de la plantilla (marca ficticia **Nácar**) está en la rama `main`.

> Nació como la landing de *calmwaters_decants* y se rediseñó como plantilla
> para perfumerías y joyerías.

## Qué incluye

- **Header fijo** con barra de avisos rotativa, buscador, favoritos y bolsa con contador.
- **Hero editorial** con collage, sello giratorio y tarjeta del producto estrella.
- **Cinta de marcas** en movimiento.
- **Categorías en bento**: perfumes, joyería, relojes, cuidado personal, hogar y regalos.
- **Carrusel de destacados** y **banner de regalos** en una sección oscura.
- **Test olfativo "Encuentra tu aroma ideal"**: 3 preguntas y te recomienda perfumes.
- **Catálogo** con pestañas por categoría, búsqueda por nombre, marca o nota,
  filtro por género y orden por precio o evaluación.
- **Vista rápida** con selector de tamaño, talla o largo, cantidad, cuotas,
  notas olfativas, acordes y detalles de cada joya.
- **Bolsa de compras** con barra de envío gratis; el pedido se envía por WhatsApp con el detalle.
- **Favoritos** guardados en el navegador.
- Beneficios, reseñas, tienda física (dirección y horario), newsletter y footer.
- Botón flotante de WhatsApp, diseño responsive y respeto por "reducir movimiento".

## Adaptarlo a otra tienda

| Qué cambiar | Dónde |
|---|---|
| Nombre, rubro, WhatsApp, Instagram, dirección, horario, avisos | `src/data/site.js` |
| Productos, precios, categorías y marcas | `src/data/productos.js` |
| Reseñas, beneficios y preguntas del test | `src/data/contenido.js` |
| Colores y tipografías | `@theme` en `src/index.css` |
| Favicon | `public/favicon.svg` |

Las fotos de joyería, relojes, velas y regalos vienen de [Unsplash](https://unsplash.com/license)
(uso libre). Para una tienda real, reemplázalas por fotos propias.

## Tecnologías

React 19 · Vite · Tailwind CSS 4 · Framer Motion

## Ejecutar en local

```bash
npm install
npm run dev
```

## Build y despliegue

```bash
npm run build
npm run preview
npx firebase-tools deploy --only hosting
```

> `.firebaserc` todavía apunta al proyecto `calmwaters-decants`. Cámbialo si
> quieres publicar la demo en otro sitio.

## Estructura

```text
src/
  components/   Secciones (Hero, Catalogo, Quiz, Paneles, VistaRapida…)
  context/      Estado de la tienda: bolsa, favoritos y paneles
  data/         Configuración, productos y textos
  utils/        Formato de precios y búsqueda
```

## Autor

**Benjamin Concha · FatekiDev**

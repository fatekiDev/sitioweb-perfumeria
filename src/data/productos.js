import { normalizar } from '../utils/formato'

// Fotos de producto en src/assets/productos, nombradas con el id del producto
const FOTOS = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/productos/*.webp', { eager: true, import: 'default' })).map(
    ([ruta, url]) => [ruta.split('/').pop().replace('.webp', ''), url],
  ),
)

/*
  Catálogo de Mair Aromas Castro.
  Solo incluye productos que la tienda mostró en su Instagram
  (@mair_aromas_castro y publicaciones compartidas con @mair_aromas_quellon).
  La tienda no publica precios, así que se muestran como "a consultar"
  (precio: null) y el pedido se confirma por WhatsApp.
  Fotos: packshots de catálogo de cada producto y, para la cartera Calvin Klein,
  la gift card y el set Lancôme, las fotos que publicó la propia tienda.
  `recorte: true` llena la tarjeta con la foto; si no, el frasco se muestra completo.
  Las notas de los perfumes de hombre son las que publicó la tienda en su
  "Top 7 perfumes de hombre".
*/

// Fotos libres de Unsplash (https://unsplash.com/license), solo ambientación
export const foto = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const CATEGORIAS = [
  {
    id: 'disenador',
    nombre: 'Perfumes de diseñador',
    bajada: 'Dior, Chanel, YSL, Versace y más',
    imagen: foto('1721068642990-09a06f8fe261', 1000),
  },
  {
    id: 'carteras',
    nombre: 'Carteras y bolsos',
    bajada: 'Calvin Klein, Marc Jacobs',
    imagen: foto('1585960622850-ed33c41d6418', 1000),
  },
  {
    id: 'regalos',
    nombre: 'Sets de regalo',
    bajada: 'Listos, bonitos y con cariño',
    imagen: foto('1674620213535-9b2a2553ef40', 900),
  },
  {
    id: 'nicho',
    nombre: 'Nicho',
    bajada: 'Fragancias de autor',
    imagen: foto('1705899844877-81bb0a0665c1', 800),
  },
  {
    id: 'cuidado',
    nombre: 'Body & cuidado',
    bajada: 'Cremas y minis perfumadas',
    imagen: foto('1601049413574-214d105b26e4', 800),
  },
]

// Categorías que son perfumes (muestran filtro por género)
export const CATEGORIAS_PERFUME = ['disenador', 'nicho']
export const esPerfume = (p) => CATEGORIAS_PERFUME.includes(p.categoria)

const CONSULTAR = [{ label: 'Tamaño a consultar', precio: null }]
const UNICA = [{ label: 'Única', precio: null }]

const LISTA = [
  /* ───────────── Perfumes de diseñador (Top 7 de hombre) ───────────── */
  {
    id: 'dior-sauvage',
    recorte: true,
    categoria: 'disenador',
    nombre: 'Sauvage',
    marca: 'Dior',
    tipo: 'Perfume de hombre',
    genero: 'Hombre',
    familia: 'Fresco',
    ocasion: 'Día',
    tono: '#35527d',
    variantes: CONSULTAR,
    etiqueta: 'Top 1',
    descripcion: 'Salvaje, poderoso, inconfundible. El número uno de nuestro top de perfumes de hombre.',
    notas: ['Bergamota', 'Pimienta', 'Ámbar', 'Ambroxan'],
    vibra: 'Salvaje, poderoso, inconfundible',
    destacado: true,
  },
  {
    id: 'ysl-y-le-parfum',
    categoria: 'disenador',
    nombre: 'Y Le Parfum',
    marca: 'Yves Saint Laurent',
    tipo: 'Le Parfum',
    genero: 'Hombre',
    familia: 'Fresco',
    ocasion: 'Noche',
    tono: '#27406b',
    variantes: CONSULTAR,
    descripcion: 'Moderno, rebelde y sofisticado. Frescura aromática con un fondo cálido de haba tonka.',
    notas: ['Manzana', 'Jengibre', 'Salvia', 'Haba tonka'],
    vibra: 'Moderno, rebelde, sofisticado',
    destacado: true,
  },
  {
    id: 'bleu-de-chanel',
    categoria: 'disenador',
    nombre: 'Bleu de Chanel',
    marca: 'Chanel',
    tipo: 'Perfume de hombre',
    genero: 'Hombre',
    familia: 'Amaderado',
    ocasion: 'Noche',
    tono: '#1d2738',
    variantes: CONSULTAR,
    descripcion: 'Seguro, sofisticado y atemporal. Cítricos luminosos sobre incienso y maderas.',
    notas: ['Cítricos', 'Incienso', 'Sándalo', 'Cedro'],
    vibra: 'Seguro, sofisticado, atemporal',
    destacado: true,
  },
  {
    id: 'acqua-di-gio',
    categoria: 'disenador',
    nombre: 'Acqua di Giò',
    marca: 'Giorgio Armani',
    tipo: 'Perfume de hombre',
    genero: 'Hombre',
    familia: 'Fresco',
    ocasion: 'Día',
    tono: '#8fb2c6',
    variantes: CONSULTAR,
    descripcion: 'Fresco, limpio y elegante. El clásico marino para el día a día.',
    notas: ['Bergamota', 'Notas marinas', 'Romero'],
    vibra: 'Fresco, limpio, elegante',
  },
  {
    id: 'versace-eros',
    categoria: 'disenador',
    nombre: 'Eros',
    marca: 'Versace',
    tipo: 'Perfume de hombre',
    genero: 'Hombre',
    familia: 'Dulce',
    ocasion: 'Noche',
    tono: '#1f8a95',
    variantes: CONSULTAR,
    descripcion: 'Seductor, intenso y magnético. Menta fresca y manzana verde sobre vainilla.',
    notas: ['Menta', 'Manzana verde', 'Vainilla'],
    vibra: 'Seductor, intenso, magnético',
  },
  {
    id: 'one-million',
    categoria: 'disenador',
    nombre: '1 Million',
    marca: 'Rabanne',
    tipo: 'Perfume de hombre',
    genero: 'Hombre',
    familia: 'Especiado',
    ocasion: 'Noche',
    tono: '#c49a2c',
    variantes: CONSULTAR,
    descripcion: 'Atractivo, audaz e irresistible. Pomelo y menta que se vuelven cálidos con canela y cuero.',
    notas: ['Pomelo', 'Menta', 'Canela', 'Cuero ámbar'],
    vibra: 'Atractivo, audaz, irresistible',
  },
  {
    id: 'born-in-roma-intense',
    categoria: 'disenador',
    nombre: 'Uomo Born in Roma Intense',
    marca: 'Valentino',
    tipo: 'Eau de Parfum Intense',
    genero: 'Hombre',
    familia: 'Dulce',
    ocasion: 'Noche',
    tono: '#7d1b2a',
    variantes: CONSULTAR,
    descripcion: 'Intenso, elegante y seductor. Vainilla y lavanda con un fondo de vetiver.',
    notas: ['Vainilla', 'Lavanda', 'Vetiver'],
    vibra: 'Intenso, elegante, seductor',
    destacado: true,
  },
  {
    id: 'crystal-emerald',
    categoria: 'disenador',
    nombre: 'Crystal Emerald',
    marca: 'Versace',
    tipo: 'Eau de Parfum',
    genero: 'Mujer',
    familia: 'Floral',
    ocasion: 'Día',
    tono: '#14a08c',
    variantes: CONSULTAR,
    etiqueta: 'Recién llegado',
    descripcion:
      '¡Ya lo tenemos en Castro! El nuevo frasco esmeralda de la línea Crystal de Versace. Visítanos y compruébalo tú misma.',
    destacado: true,
  },

  /* ───────────── Nicho ───────────── */
  {
    id: 'xerjoff-naxos',
    categoria: 'nicho',
    nombre: 'Naxos',
    marca: 'Xerjoff',
    tipo: 'Eau de Parfum',
    genero: 'Unisex',
    familia: 'Dulce',
    ocasion: 'Noche',
    tono: '#b98325',
    variantes: CONSULTAR,
    etiqueta: 'Nicho',
    descripcion:
      'Una súper fragancia de autor que Mair Aromas trae para ti: miel, tabaco y vainilla con un toque de lavanda.',
    notas: ['Lavanda', 'Bergamota', 'Miel', 'Canela', 'Tabaco', 'Haba tonka', 'Vainilla'],
    vibra: 'Cálido, dulce, sofisticado',
    destacado: true,
  },

  /* ───────────── Body & cuidado ───────────── */
  {
    id: 'vs-cremas',
    categoria: 'cuidado',
    nombre: 'Set de Cremas Corporales',
    marca: "Victoria's Secret",
    tipo: 'Set de 4 lociones',
    tono: '#c97a9e',
    variantes: UNICA,
    descripcion:
      'Cuatro lociones corporales de las fragancias más queridas de Victoria’s Secret, en caja lista para regalar.',
    detalles: ['Love Spell', 'Pure Seduction', 'Aqua Kiss', 'Velvet Petals'],
  },
  {
    id: 'vs-minis',
    categoria: 'cuidado',
    nombre: 'Set de Minis Perfumadas',
    marca: "Victoria's Secret",
    tipo: 'Colección de miniaturas',
    tono: '#e08aa4',
    variantes: UNICA,
    descripcion:
      'Caja con una colección de miniaturas de fragancias para descubrir tu favorita o llevar en la cartera.',
    detalles: ['Varias fragancias en formato mini', 'Caja de regalo'],
  },

  /* ───────────── Sets de regalo ───────────── */
  {
    id: 'lancome-barbara-cox',
    recorte: true,
    categoria: 'regalos',
    nombre: 'Set Lancôme × Barbara Cox',
    marca: 'Lancôme',
    tipo: 'Edición especial',
    tono: '#b48fc9',
    variantes: UNICA,
    etiqueta: 'Edición especial',
    descripcion:
      'Set de tratamiento Lancôme en la caja ilustrada por Barbara Cox. Un regalo que se luce desde que se abre.',
    detalles: ['Caja ilustrada edición Barbara Cox', 'Productos de tratamiento Lancôme'],
    destacado: true,
  },
  {
    id: 'sets-armados',
    imagen: foto('1674620213535-9b2a2553ef40', 800),
    recorte: true,
    categoria: 'regalos',
    nombre: 'Sets de Regalo Armados',
    marca: 'Mair Aromas',
    tipo: 'Neceser o tote con sorpresas',
    tono: '#a56e81',
    variantes: UNICA,
    descripcion:
      'Nuestros sets de regalo vienen listos, bonitos y con cariño: neceser o bolso con perfume, cuidado de la piel y accesorios.',
    detalles: [
      'Miniatura de La Vie Est Belle de Lancôme',
      'Cuidado facial y mascarillas',
      'Accesorios para el pelo y aros',
      'Neceser o bolso de regalo',
    ],
  },
  {
    id: 'gift-card',
    recorte: true,
    categoria: 'regalos',
    nombre: 'Gift Card',
    marca: 'Mair Aromas',
    tipo: 'Tarjeta de regalo',
    tono: '#4eb1a6',
    variantes: [{ label: 'Monto a elección', precio: null }],
    etiqueta: 'Nuevo',
    descripcion:
      'Regálale a esa persona especial una gift card para que elija lo que más le guste. El monto lo defines tú.',
    detalles: ['Monto a elección', 'Válida en la tienda de Castro'],
    destacado: true,
  },

  /* ───────────── Carteras y bolsos ───────────── */
  {
    id: 'ck-tote',
    categoria: 'carteras',
    nombre: 'Bolso Tote Acolchado',
    marca: 'Calvin Klein',
    tipo: 'Bolso tote',
    tono: '#2b2b2b',
    variantes: UNICA,
    descripcion: 'Tote negro acolchado con asas de cadena plateada. Amplio, liviano y combina con todo.',
    detalles: ['Color negro', 'Cadena plateada en las asas', 'Formato tote'],
  },
  {
    id: 'mj-tote-bag',
    categoria: 'carteras',
    nombre: 'The Tote Bag Teddy',
    marca: 'Marc Jacobs',
    tipo: 'Bolso tote',
    tono: '#6b5646',
    variantes: UNICA,
    descripcion: 'El icónico The Tote Bag en versión teddy, suave y abrigado. Perfecto para el invierno chilote.',
    detalles: ['Textura teddy', 'Color café', 'Formato tote'],
  },
]

export const PRODUCTOS = LISTA.map((p) => ({ ...p, imagen: p.imagen ?? FOTOS[p.id] }))

// Texto en el que se busca: nombre, marca, tipo, categoría y notas
export const textoBuscable = (p) =>
  normalizar(
    [p.nombre, p.marca, p.tipo, p.categoria, p.familia, p.genero, ...(p.notas ?? []), ...(p.detalles ?? [])]
      .filter(Boolean)
      .join(' '),
  )

// null cuando el precio se consulta por WhatsApp
export const precioDesde = (p) => {
  const precios = p.variantes.map((v) => v.precio)
  return precios.some((v) => v == null) ? null : Math.min(...precios)
}

// Marcas que la tienda ha mostrado en su Instagram
export const MARCAS = [
  'Dior',
  'Chanel',
  'Yves Saint Laurent',
  'Giorgio Armani',
  'Versace',
  'Rabanne',
  'Valentino',
  'Xerjoff',
  'Lancôme',
  "Victoria's Secret",
  'Calvin Klein',
  'Marc Jacobs',
]

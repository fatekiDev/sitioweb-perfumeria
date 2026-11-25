import scandal from '../assets/perfumes/scandal-pour-homme.webp'
import stronger from '../assets/perfumes/stronger-with-you.webp'
import acqua from '../assets/perfumes/acqua-di-gio.webp'
import liquidBrun from '../assets/perfumes/Liquid-brun.webp'
import mandarinSky from '../assets/perfumes/ODYSSEY-MANDARIN.webp'
import { normalizar } from '../utils/formato'

// Fotos libres de Unsplash (https://unsplash.com/license)
export const foto = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const CATEGORIAS = [
  {
    id: 'arabes',
    nombre: 'Perfumes árabes',
    bajada: 'Lattafa, Armaf, French Avenue y más',
    imagen: foto('1738414808975-201966230c59', 1000),
  },
  {
    id: 'disenador',
    nombre: 'Diseñador',
    bajada: 'Las grandes casas',
    imagen: foto('1721068642990-09a06f8fe261', 1000),
  },
  {
    id: 'nicho',
    nombre: 'Nicho',
    bajada: 'Fragancias de autor',
    imagen: foto('1705899844877-81bb0a0665c1', 800),
  },
  {
    id: 'accesorios',
    nombre: 'Accesorios',
    bajada: 'Joyas y relojes con estilo',
    imagen: foto('1585960622850-ed33c41d6418', 800),
  },
  {
    id: 'cuidado',
    nombre: 'Body & cremas',
    bajada: 'Body mists y cremas perfumadas',
    imagen: foto('1601049413574-214d105b26e4', 800),
  },
  {
    id: 'regalos',
    nombre: 'Sets de regalo',
    bajada: 'Listos para sorprender',
    imagen: foto('1674620213535-9b2a2553ef40', 800),
  },
]

// Categorías que son perfumes (muestran filtro por género y notas)
export const CATEGORIAS_PERFUME = ['arabes', 'disenador', 'nicho']
export const esPerfume = (p) => CATEGORIAS_PERFUME.includes(p.categoria)

const TAMANOS = (cincuenta, cien) => [
  { label: '50 ml', precio: cincuenta },
  { label: '100 ml', precio: cien },
]

const tallas = (precio) =>
  ['Talla 10', 'Talla 12', 'Talla 14', 'Talla 16'].map((label) => ({
    label,
    precio,
  }))

export const PRODUCTOS = [
  /* ───────────── Perfumes ───────────── */
  {
    id: 'scandal-pour-homme',
    categoria: 'disenador',
    nombre: 'Scandal Pour Homme',
    marca: 'Jean Paul Gaultier',
    tipo: 'Eau de Toilette',
    genero: 'Hombre',
    familia: 'Dulce',
    ocasion: 'Noche',
    imagen: scandal,
    recorte: false,
    variantes: TAMANOS(69990, 92990),
    etiqueta: 'Más vendido',
    rating: 4.9,
    resenas: 128,
    descripcion:
      'Caramelo, esclarea y vetiver. Moderna, seductora y fácil de llevar, tanto de día como en una salida especial.',
    notas: {
      salida: ['Mandarina', 'Esclarea'],
      corazon: ['Caramelo', 'Haba tonka'],
      fondo: ['Vetiver'],
    },
    acordes: [
      ['Caramelo', 100],
      ['Aromático', 82],
      ['Dulce', 76],
      ['Cítrico', 70],
      ['Ámbar', 60],
      ['Amaderado', 48],
    ],
    destacado: true,
  },
  {
    id: 'stronger-with-you',
    categoria: 'disenador',
    nombre: 'Stronger With You Intensely',
    marca: 'Emporio Armani',
    tipo: 'Eau de Parfum',
    genero: 'Hombre',
    familia: 'Dulce',
    ocasion: 'Noche',
    imagen: stronger,
    recorte: false,
    variantes: TAMANOS(79990, 104990),
    rating: 4.8,
    resenas: 96,
    descripcion:
      'Intensa, cálida y envolvente: toffee, canela y vainilla sobre un fondo ambarado. Ideal para los días fríos.',
    notas: {
      salida: ['Pimienta rosa', 'Enebro', 'Violeta'],
      corazon: ['Toffee', 'Canela', 'Lavanda', 'Salvia'],
      fondo: ['Vainilla', 'Ámbar', 'Haba tonka', 'Gamuza'],
    },
    acordes: [
      ['Avainillado', 100],
      ['Dulce', 90],
      ['Ámbar', 75],
      ['Canela', 70],
      ['Cálido especiado', 65],
      ['Atalcado', 58],
    ],
    destacado: true,
  },
  {
    id: 'acqua-di-gio-profondo',
    categoria: 'disenador',
    nombre: 'Acqua di Giò Profondo',
    marca: 'Giorgio Armani',
    tipo: 'Eau de Parfum',
    genero: 'Hombre',
    familia: 'Fresco',
    ocasion: 'Día',
    imagen: acqua,
    recorte: false,
    variantes: TAMANOS(74990, 99990),
    etiqueta: 'Nuevo',
    rating: 4.7,
    resenas: 74,
    descripcion:
      'Frescura marina intensa y duradera. Perfecta para el trabajo, la universidad y el día a día.',
    notas: {
      salida: ['Notas marinas', 'Bergamota', 'Mandarina verde'],
      corazon: ['Romero', 'Lavanda', 'Ciprés'],
      fondo: ['Notas minerales', 'Almizcle', 'Pachulí'],
    },
    acordes: [
      ['Marino', 100],
      ['Aromático', 100],
      ['Cítrico', 80],
      ['Fresco especiado', 74],
      ['Amaderado', 64],
      ['Mineral', 58],
    ],
  },
  {
    id: 'liquid-brun',
    categoria: 'arabes',
    nombre: 'Liquid Brun',
    marca: 'French Avenue',
    tipo: 'Eau de Parfum',
    genero: 'Unisex',
    familia: 'Dulce',
    ocasion: 'Noche',
    imagen: liquidBrun,
    recorte: false,
    variantes: [{ label: '100 ml', precio: 39990 }],
    etiqueta: 'Tendencia',
    rating: 4.8,
    resenas: 61,
    descripcion:
      'Cardamomo, canela, bourbon y praliné. Especiada, cálida y de gran duración para noches donde quieres dejar huella.',
    notas: {
      salida: ['Canela', 'Azahar', 'Cardamomo', 'Bergamota'],
      corazon: ['Vainilla', 'Bourbon', 'Elemí'],
      fondo: ['Praliné', 'Ambroxan', 'Gaiac', 'Almizcle'],
    },
    acordes: [
      ['Dulce', 100],
      ['Cálido especiado', 92],
      ['Avainillado', 90],
      ['Canela', 78],
      ['Floral blanco', 67],
      ['Ámbar', 47],
    ],
    destacado: true,
  },
  {
    id: 'mandarin-sky',
    categoria: 'arabes',
    nombre: 'Mandarin Sky',
    marca: 'Armaf Odyssey',
    tipo: 'Eau de Parfum',
    genero: 'Hombre',
    familia: 'Cítrico',
    ocasion: 'Día',
    imagen: mandarinSky,
    recorte: false,
    variantes: [{ label: '100 ml', precio: 34990 }],
    rating: 4.6,
    resenas: 52,
    descripcion:
      'Mandarina vibrante con matices de caramelo y madera. Refrescante, alegre y muy rendidora.',
    notas: {
      salida: ['Mandarina', 'Naranja', 'Azafrán', 'Salvia'],
      corazon: ['Caramelo', 'Haba tonka'],
      fondo: ['Ambroxan', 'Cedro', 'Vetiver'],
    },
    acordes: [
      ['Cítrico', 100],
      ['Caramelo', 88],
      ['Dulce', 84],
      ['Ámbar', 76],
      ['Aromático', 66],
      ['Amaderado', 55],
    ],
  },
  {
    id: 'attar-royal',
    categoria: 'arabes',
    nombre: 'Attar Royal',
    marca: 'Colección Privada',
    tipo: 'Aceite perfumado · 12 ml',
    genero: 'Unisex',
    familia: 'Oud',
    ocasion: 'Noche',
    imagen: foto('1738414808975-201966230c59'),
    recorte: true,
    variantes: [{ label: '12 ml', precio: 19990 }],
    etiqueta: 'Nuevo',
    rating: 4.8,
    resenas: 12,
    descripcion:
      'Aceite perfumado sin alcohol al estilo tradicional árabe. Rosa, oud y almizcle que duran todo el día sobre la piel.',
    notas: {
      salida: ['Rosa taifi', 'Azafrán'],
      corazon: ['Oud', 'Incienso'],
      fondo: ['Almizcle', 'Sándalo'],
    },
    acordes: [
      ['Oud', 100],
      ['Rosa', 82],
      ['Almizclado', 70],
      ['Amaderado', 64],
      ['Especiado', 50],
    ],
    destacado: true,
  },
  {
    id: 'obsidian-elixir',
    categoria: 'nicho',
    nombre: 'Obsidian Elixir',
    marca: 'Colección Privada',
    tipo: 'Extrait de Parfum',
    genero: 'Unisex',
    familia: 'Oud',
    ocasion: 'Noche',
    imagen: foto('1772191399367-91ed8d95664b'),
    recorte: true,
    variantes: TAMANOS(49990, 74990),
    etiqueta: 'Exclusivo',
    rating: 5,
    resenas: 38,
    descripcion:
      'Oud, ámbar y azafrán en una fragancia de autor profunda y elegante. Proyección y duración de otro nivel.',
    notas: {
      salida: ['Azafrán', 'Bergamota'],
      corazon: ['Rosa damascena', 'Oud'],
      fondo: ['Ámbar', 'Benjuí', 'Vainilla'],
    },
    acordes: [
      ['Ámbar', 100],
      ['Resinoso', 85],
      ['Avainillado', 72],
      ['Especiado', 60],
      ['Floral', 45],
    ],
    destacado: true,
  },
  {
    id: 'musc-blanc',
    categoria: 'nicho',
    nombre: 'Musc Blanc',
    marca: 'Colección Privada',
    tipo: 'Eau de Parfum',
    genero: 'Mujer',
    familia: 'Floral',
    ocasion: 'Día',
    imagen: foto('1666621630026-862eea07236c'),
    recorte: true,
    variantes: TAMANOS(44990, 64990),
    rating: 4.9,
    resenas: 44,
    descripcion:
      'Almizcles blancos, peonía y algodón. Limpia, luminosa y suave como piel recién duchada.',
    notas: {
      salida: ['Pera', 'Bergamota'],
      corazon: ['Peonía', 'Flor de algodón'],
      fondo: ['Almizcle blanco', 'Cedro'],
    },
    acordes: [
      ['Almizclado', 100],
      ['Floral', 82],
      ['Atalcado', 70],
      ['Fresco', 58],
      ['Afrutado', 40],
    ],
  },
  {
    id: 'bois-marin',
    categoria: 'nicho',
    nombre: 'Bois Marin',
    marca: 'Colección Privada',
    tipo: 'Eau de Parfum',
    genero: 'Unisex',
    familia: 'Fresco',
    ocasion: 'Día',
    imagen: foto('1705899844877-81bb0a0665c1'),
    recorte: true,
    variantes: TAMANOS(44990, 64990),
    etiqueta: 'Nuevo',
    rating: 4.7,
    resenas: 19,
    descripcion:
      'Sal marina, ciprés y madera flotante. Un paseo por la costa en invierno.',
    notas: {
      salida: ['Sal marina', 'Limón'],
      corazon: ['Ciprés', 'Romero'],
      fondo: ['Madera flotante', 'Ambroxan'],
    },
    acordes: [
      ['Marino', 100],
      ['Amaderado', 80],
      ['Aromático', 66],
      ['Cítrico', 54],
      ['Mineral', 42],
    ],
  },

  /* ───────────── Accesorios ───────────── */
  {
    id: 'argollas-torsade',
    categoria: 'accesorios',
    nombre: 'Argollas Torsade',
    marca: 'Aura Lux Accesorios',
    tipo: 'Plata 925 con baño de oro 18k',
    imagen: foto('1617038220319-276d3cfab638'),
    recorte: true,
    variantes: [{ label: 'Única', precio: 24990 }],
    etiqueta: 'Más vendido',
    rating: 4.9,
    resenas: 87,
    descripcion:
      'Argollas trenzadas de diámetro mediano. Livianas, hipoalergénicas y perfectas para el uso diario.',
    detalles: ['Plata 925 con baño de oro 18k', 'Diámetro 2,5 cm', 'Cierre de presión', 'Incluye estuche'],
    destacado: true,
  },
  {
    id: 'pulsera-gourmet',
    categoria: 'accesorios',
    nombre: 'Pulsera Cadena Gourmet',
    marca: 'Aura Lux Accesorios',
    tipo: 'Acero quirúrgico dorado',
    imagen: foto('1602173574767-37ac01994b2a'),
    recorte: true,
    variantes: [{ label: 'Única', precio: 39990 }],
    rating: 4.7,
    resenas: 31,
    descripcion:
      'Eslabones gruesos con brillo espejo. Una pieza statement que no se oscurece con el uso.',
    detalles: ['Acero quirúrgico 316L', 'Baño PVD dorado', 'Largo 19 cm', 'Resistente al agua'],
  },
  {
    id: 'collar-medalla',
    categoria: 'accesorios',
    nombre: 'Collar Medalla Ovalada',
    marca: 'Aura Lux Accesorios',
    tipo: 'Plata 925 con baño de oro 18k',
    imagen: foto('1783541507490-edb026e2a961'),
    recorte: true,
    variantes: [
      { label: '40 cm', precio: 36990 },
      { label: '45 cm', precio: 38990 },
    ],
    rating: 4.9,
    resenas: 42,
    descripcion:
      'Medalla ovalada lisa, lista para grabar. Un regalo con significado que se usa todos los días.',
    detalles: ['Plata 925 con baño de oro 18k', 'Grabado gratis', 'Cadena forzada', 'Incluye estuche'],
    destacado: true,
  },
  {
    id: 'trio-anillos',
    categoria: 'accesorios',
    nombre: 'Trío de Anillos Stack',
    marca: 'Aura Lux Accesorios',
    tipo: 'Baño de oro 18k',
    imagen: foto('1631982690223-8aa4be0a2497'),
    recorte: true,
    variantes: tallas(44990),
    precioAntes: 52990,
    rating: 4.8,
    resenas: 29,
    descripcion:
      'Tres anillos finos para combinar entre sí o usar por separado. Liso, martillado y con circonia.',
    detalles: ['Plata 925 con baño de oro 18k', 'Set de 3 anillos', 'Circonia cúbica', 'Incluye estuche'],
  },
  {
    id: 'aros-perla',
    categoria: 'accesorios',
    nombre: 'Aros Perla Barroca',
    marca: 'Aura Lux Accesorios',
    tipo: 'Perla de agua dulce',
    imagen: foto('1682822749969-61a63203c501'),
    recorte: true,
    variantes: [{ label: 'Única', precio: 29990 }],
    rating: 5,
    resenas: 35,
    descripcion:
      'Perlas de agua dulce de forma irregular: cada par es único. Clásicos con un giro moderno.',
    detalles: ['Perla natural de agua dulce', 'Base de plata 925', 'Largo 2 cm', 'Incluye estuche'],
  },
  {
    id: 'reloj-lumiere',
    categoria: 'accesorios',
    nombre: 'Reloj Lumière',
    marca: 'Aura Lux Accesorios',
    tipo: 'Acero dorado · 36 mm',
    imagen: foto('1604242692760-2f7b0c26856d'),
    recorte: true,
    variantes: [{ label: 'Única', precio: 129990 }],
    rating: 4.8,
    resenas: 14,
    descripcion:
      'Esfera blanca minimalista y caja dorada. Un clásico que combina con todo, de la oficina a la noche.',
    detalles: ['Máquina de cuarzo japonesa', 'Caja de 36 mm', 'Resistente al agua 3 ATM', '2 años de garantía'],
  },
  {
    id: 'ritual-ambar',
    categoria: 'cuidado',
    nombre: 'Ritual Ámbar',
    marca: 'Aura Lux Body',
    tipo: 'Crema + aceite seco',
    imagen: foto('1601049413574-214d105b26e4'),
    recorte: true,
    variantes: [{ label: 'Set 2 productos', precio: 27990 }],
    rating: 4.8,
    resenas: 40,
    descripcion:
      'Crema hidratante y aceite seco de ámbar. Prolonga tu fragancia favorita por horas.',
    detalles: ['Crema corporal 200 ml', 'Aceite seco 100 ml', 'Vegano y cruelty free'],
  },
  {
    id: 'kit-noir',
    categoria: 'cuidado',
    nombre: 'Set Body Mist Noir',
    marca: 'Aura Lux Body',
    tipo: 'Body mist + crema de manos',
    imagen: foto('1633793566189-8e9fe6f817fc'),
    recorte: true,
    variantes: [{ label: 'Set', precio: 24990 }],
    rating: 4.6,
    resenas: 21,
    descripcion:
      'Body mist y crema de manos con notas de vainilla y oud. El complemento perfecto para tu perfume árabe.',
    detalles: ['Body mist 250 ml', 'Crema de manos 75 ml', 'Notas de vainilla y oud'],
  },

  {
    id: 'set-regalo',
    categoria: 'regalos',
    nombre: 'Set Perfume + Accesorio',
    marca: 'Aura Lux',
    tipo: 'Perfume árabe + joya',
    imagen: foto('1674620213535-9b2a2553ef40'),
    recorte: true,
    variantes: [{ label: 'Set completo', precio: 54990 }],
    precioAntes: 64990,
    etiqueta: '-15%',
    rating: 5,
    resenas: 33,
    descripcion:
      'Un perfume árabe de 100 ml a elección y un accesorio de la colección, en caja de regalo con tarjeta.',
    detalles: ['Perfume árabe 100 ml a elección', 'Accesorio a elección', 'Caja de regalo y tarjeta'],
    destacado: true,
  },
  {
    id: 'caja-sorpresa',
    categoria: 'regalos',
    nombre: 'Trío Árabe Descubrimiento',
    marca: 'Aura Lux',
    tipo: '3 perfumes de 30 ml',
    imagen: foto('1759563871375-d5b140f6646e'),
    recorte: true,
    variantes: [
      { label: 'Selección Hombre', precio: 39990 },
      { label: 'Selección Mujer', precio: 39990 },
      { label: 'Selección Dulces', precio: 39990 },
    ],
    rating: 4.9,
    resenas: 58,
    descripcion:
      'Tres best sellers árabes en formato viaje. La forma ideal de descubrir el mundo de la perfumería árabe.',
    detalles: ['3 perfumes de 30 ml', 'Selección por estilo', 'Caja de regalo'],
  },
]

// Texto en el que se busca: nombre, marca, tipo, categoría y notas
export const textoBuscable = (p) =>
  normalizar(
    [p.nombre, p.marca, p.tipo, p.categoria, p.familia, p.genero, ...(p.notas ? Object.values(p.notas).flat() : [])]
      .filter(Boolean)
      .join(' '),
  )

export const precioDesde = (p) => Math.min(...p.variantes.map((v) => v.precio))

export const MARCAS = [
  'Lattafa',
  'Armaf',
  'Afnan',
  'French Avenue',
  'Maison Alhambra',
  'Rasasi',
  'Jean Paul Gaultier',
  'Giorgio Armani',
  'Paco Rabanne',
  'Versace',
]

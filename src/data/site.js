/*
  Configuración de la tienda.
  Demo preparada para Aura Lux (@aura.lux.cl).
  Los datos marcados con "por confirmar" hay que validarlos con la tienda.
*/
export const SITE = {
  nombre: 'Aura Lux',
  monograma: 'AL',
  rubro: 'Perfumes & Accesorios',
  eslogan: 'Más de 150 fragancias árabes, de diseñador y de nicho. Accesorios con estilo y los mejores precios.',

  // Por confirmar: número en formato internacional, sin "+" ni espacios
  whatsapp: '56900000000',
  instagram: 'https://www.instagram.com/aura.lux.cl/',
  instagramUsuario: '@aura.lux.cl',
  correo: 'contacto@auralux.cl', // por confirmar
  telefono: '+56 9 0000 0000', // por confirmar

  tienda: {
    direccion: 'Dirección de la tienda', // por confirmar
    comuna: 'Chile',
    horario: [
      ['Lunes a viernes', '10:30 – 19:30'], // por confirmar
      ['Sábado', '11:00 – 18:00'],
      ['Domingo', 'Cerrado'],
    ],
    mapa: 'https://maps.google.com/?q=Aura+Lux+Perfumes',
  },

  envioGratisDesde: 60000, // por confirmar
  cuotas: 3,

  avisos: [
    '+150 fragancias árabes, diseñador y nicho',
    'Envíos a todo Chile',
    'Sorteos todos los meses en Instagram',
    'Variedad y los mejores precios',
  ],

  autor: {
    nombre: 'FatekiDev',
    url: 'https://github.com/fatekiDev',
  },
}

export const whatsappLink = (mensaje = '') =>
  `https://wa.me/${SITE.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`

// Menú principal: las categorías filtran el catálogo, el resto son anclas
export const LINKS = [
  { label: 'Árabes', categoria: 'arabes' },
  { label: 'Diseñador', categoria: 'disenador' },
  { label: 'Nicho', categoria: 'nicho' },
  { label: 'Accesorios', categoria: 'accesorios' },
  { label: 'Tu aroma ideal', href: '#quiz' },
  { label: 'Tienda', href: '#tienda' },
]

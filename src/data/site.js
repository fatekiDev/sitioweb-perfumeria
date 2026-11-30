/*
  Configuración de la tienda.
  Propuesta de sitio para Mair Aromas Castro (@mair_aromas_castro).
  Dirección, horario y WhatsApp vienen de la biografía de su Instagram.
*/
export const SITE = {
  nombre: 'Mair Aromas',
  rubro: 'Perfumes · Carteras · Relojes',
  eslogan:
    'Perfumes, carteras, relojes y maquillaje en el corazón de Castro. Exclusividad, buenos precios y, sobre todo, verte y sentirte bien.',

  // Número del enlace de WhatsApp de su biografía (wa.link/q6495b)
  whatsapp: '56937243050',
  instagram: 'https://www.instagram.com/mair_aromas_castro/',
  instagramUsuario: '@mair_aromas_castro',

  tienda: {
    direccion: 'Serrano 456',
    referencia: 'A un costado del Centro Médico El Bosque',
    comuna: 'Castro, Chiloé',
    horario: [
      ['Lunes a sábado', '09:45 – 19:30'],
      ['Domingo', '13:00 – 19:00'],
    ],
    mapa: 'https://www.google.com/maps/search/?api=1&query=Serrano+456+Castro+Chilo%C3%A9',
  },

  avisos: [
    'Serrano 456, Castro · a un costado del Centro Médico El Bosque',
    'Abiertos todos los días · domingo de 13:00 a 19:00',
    'Gift cards: el monto lo defines tú',
    'Precios y stock al día por WhatsApp',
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
  { label: 'Perfumes', categoria: 'disenador' },
  { label: 'Nicho', categoria: 'nicho' },
  { label: 'Carteras', categoria: 'carteras' },
  { label: 'Regalos', categoria: 'regalos' },
  { label: 'Tu aroma ideal', href: '#quiz' },
  { label: 'Tienda', href: '#tienda' },
]

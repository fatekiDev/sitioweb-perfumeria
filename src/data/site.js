/*
  Configuración de la tienda.
  Cambia estos datos para presentar la demo a otra perfumería:
  nombre, contacto, dirección y mensajes comerciales.
*/
export const SITE = {
  nombre: 'Nácar',
  rubro: 'Perfumería & Joyería',
  eslogan: 'Fragancias, joyas y regalos que se recuerdan.',

  // Número en formato internacional, sin "+" ni espacios
  whatsapp: '56912345678',
  instagram: 'https://www.instagram.com/',
  correo: 'hola@nacar.cl',
  telefono: '+56 9 1234 5678',

  tienda: {
    direccion: 'Av. Providencia 2124, local 12',
    comuna: 'Providencia, Santiago',
    horario: [
      ['Lunes a viernes', '10:00 – 20:00'],
      ['Sábado', '10:00 – 18:00'],
      ['Domingo', 'Cerrado'],
    ],
    mapa: 'https://maps.google.com/?q=Av.+Providencia+2124,+Providencia',
  },

  envioGratisDesde: 50000,
  cuotas: 6,

  avisos: [
    'Envío gratis en compras sobre $50.000',
    'Hasta 6 cuotas sin interés',
    'Envoltorio de regalo sin costo',
    'Retiro en tienda el mismo día',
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
  { label: 'Perfumes', categoria: 'perfumes' },
  { label: 'Joyería', categoria: 'joyeria' },
  { label: 'Relojes', categoria: 'relojes' },
  { label: 'Regalos', categoria: 'regalos' },
  { label: 'Tu aroma ideal', href: '#quiz' },
  { label: 'Tienda', href: '#tienda' },
]

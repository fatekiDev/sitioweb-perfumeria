// Textos de demostración. Reemplázalos por reseñas reales de la tienda.
export const RESENAS = [
  {
    autor: 'Camila R.',
    ciudad: 'Santiago',
    texto:
      'Compré un perfume y unas argollas para regalo. Llegó todo envuelto precioso y con una tarjeta escrita a mano. Volveré seguro.',
    producto: 'Argollas Torsade',
  },
  {
    autor: 'Matías F.',
    ciudad: 'Viña del Mar',
    texto:
      'Me asesoraron por WhatsApp para elegir mi primer perfume de nicho. Probé con la caja de decants y después compré el frasco.',
    producto: 'Caja Descubrimiento',
  },
  {
    autor: 'Fernanda L.',
    ciudad: 'Concepción',
    texto:
      'El despacho fue rapidísimo y el collar es todavía más lindo en persona. Lo uso todos los días y no se ha oscurecido.',
    producto: 'Collar Medalla Ovalada',
  },
  {
    autor: 'Diego A.',
    ciudad: 'Providencia',
    texto:
      'La tienda física es preciosa y la atención es de otro nivel. Te dejan probar todo con calma.',
    producto: 'Ambre Doré',
  },
]

export const BENEFICIOS = [
  { icono: 'camion', titulo: 'Envío a todo Chile', texto: 'Gratis sobre $50.000' },
  { icono: 'sello', titulo: '100% originales', texto: 'Productos con garantía' },
  { icono: 'tarjeta', titulo: 'Hasta 6 cuotas', texto: 'Sin interés con tarjetas' },
  { icono: 'regalo', titulo: 'Envoltorio de regalo', texto: 'Sin costo adicional' },
]

// Preguntas del test "Encuentra tu fragancia"
export const QUIZ = [
  {
    id: 'genero',
    pregunta: '¿Para quién es la fragancia?',
    opciones: ['Para mí (mujer)', 'Para mí (hombre)', 'Me da igual', 'Es un regalo'],
  },
  {
    id: 'familia',
    pregunta: '¿Qué tipo de aroma te atrae más?',
    opciones: ['Dulce y cálido', 'Fresco y limpio', 'Floral y suave', 'Intenso y ambarado'],
  },
  {
    id: 'ocasion',
    pregunta: '¿Cuándo la usarías?',
    opciones: ['Día a día', 'Noches y salidas', 'Ocasiones especiales'],
  },
]

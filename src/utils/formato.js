const clp = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
})

// Sin precio publicado: se consulta por WhatsApp
export const precio = (valor) => (valor == null ? 'Precio a consultar' : clp.format(valor))

// "Pachulí" -> "pachuli"
export const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

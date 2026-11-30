import { motion } from 'framer-motion'

// Aparición suave al entrar en pantalla
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Componente = motion[as]
  return (
    <Componente
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Componente>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.28em] text-oro ${className}`}>
      {children}
    </p>
  )
}

export function Titulo({ children, className = '' }) {
  return (
    <h2 className={`font-display text-4xl leading-[1.05] tracking-tight md:text-6xl ${className}`}>
      {children}
    </h2>
  )
}

// Frasco redondo con tapa, como el del logo de Mair Aromas
export function Frasco({ tono = '#4eb1a6', className = '' }) {
  return (
    <svg viewBox="0 0 100 112" className={className} aria-hidden="true">
      <rect x="41" y="2" width="18" height="14" rx="2.5" fill={tono} />
      <rect x="45" y="16" width="10" height="6" fill={tono} opacity="0.55" />
      <circle cx="50" cy="66" r="42" fill={tono} fillOpacity="0.1" stroke={tono} strokeWidth="3.5" />
      <circle cx="50" cy="66" r="31" fill="none" stroke={tono} strokeOpacity="0.25" strokeWidth="1.5" />
      <path d="M30 52 q6 -10 16 -12" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

/*
  Imagen de producto. Los packshots (fondo blanco) se muestran completos y se
  funden con el fondo de la tarjeta; con `recorte: true` la foto llena el espacio.
  Si un producto no tiene foto, se dibuja el frasco del logo en su color.
  `mini` es para miniaturas (pedido, favoritos, búsqueda).
*/
export function ImagenProducto({ producto, className = '', tamano = 'normal', mini = false }) {
  if (producto.imagen) {
    const llenar = producto.recorte
    const relleno = mini ? 'p-1' : tamano === 'grande' ? 'p-10' : 'p-5 md:p-6'
    return (
      <img
        src={producto.imagen}
        alt={`${producto.marca} ${producto.nombre}`}
        loading="lazy"
        className={`h-full w-full transition-transform duration-700 ease-out ${
          llenar ? 'object-cover' : `object-contain mix-blend-multiply ${relleno}`
        } ${className}`}
      />
    )
  }

  const grande = tamano === 'grande'
  return (
    <div
      role="img"
      aria-label={`${producto.marca} ${producto.nombre}`}
      className={`flex h-full w-full flex-col items-center justify-center text-center transition-transform duration-700 ease-out ${
        mini ? 'p-2' : grande ? 'gap-6 p-10' : 'gap-4 p-5 md:p-6'
      } ${className}`}
    >
      <Frasco tono={producto.tono} className={mini ? 'h-full w-auto max-w-full' : grande ? 'w-40 md:w-48' : 'w-[50%]'} />
      {grande && (
        <div>
          <p
            className={`font-semibold uppercase text-piedra ${
              grande ? 'text-xs tracking-[0.3em]' : 'text-[9px] tracking-[0.24em] md:text-[10px]'
            }`}
          >
            {producto.marca}
          </p>
          <p className={`mt-1.5 font-display leading-tight ${grande ? 'text-3xl' : 'text-lg md:text-xl'}`}>
            {producto.nombre}
          </p>
        </div>
      )}
    </div>
  )
}

export function Boton({ children, variante = 'solido', className = '', as = 'button', ...props }) {
  const Componente = as
  const estilos = {
    solido: 'bg-oro text-crema hover:bg-oro-claro',
    contorno: 'border border-tinta/40 text-tinta hover:border-oro hover:text-oro',
    claro: 'bg-oro text-crema hover:bg-oro-claro',
    contornoClaro: 'border border-tinta/40 text-tinta hover:border-oro hover:text-oro',
  }
  return (
    <Componente
      {...(Componente === 'button' ? { type: 'button' } : {})}
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${estilos[variante]} ${className}`}
    >
      {children}
    </Componente>
  )
}

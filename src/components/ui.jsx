import { motion } from 'framer-motion'
import { IconoEstrella } from './Iconos'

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

// Imagen de producto: los frascos con fondo transparente se muestran
// completos; las fotos se recortan para llenar el espacio.
export function ImagenProducto({ producto, className = '', tamano = 'normal' }) {
  const contener = !producto.recorte
  return (
    <img
      src={producto.imagen}
      alt={producto.nombre}
      loading="lazy"
      className={
        'h-full w-full transition-transform duration-700 ease-out ' +
        (contener
          ? `object-contain drop-shadow-[0_18px_25px_rgba(28,25,23,0.18)] ${tamano === 'grande' ? 'p-10' : 'p-6 md:p-8'}`
          : 'object-cover') +
        ' ' +
        className
      }
    />
  )
}

export function Estrellas({ rating, resenas, className = '' }) {
  return (
    <div className={`flex items-center gap-1.5 text-xs text-piedra ${className}`}>
      <span className="flex text-oro" aria-label={`${rating} de 5 estrellas`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <IconoEstrella key={n} className={`h-3 w-3 ${n <= Math.round(rating) ? '' : 'opacity-25'}`} />
        ))}
      </span>
      <span>
        {rating.toFixed(1)}
        {resenas ? ` (${resenas})` : ''}
      </span>
    </div>
  )
}

export function Boton({ children, variante = 'solido', className = '', as = 'button', ...props }) {
  const Componente = as
  const estilos = {
    solido: 'bg-tinta text-crema hover:bg-oro',
    contorno: 'border border-tinta/80 text-tinta hover:bg-tinta hover:text-crema',
    claro: 'bg-crema text-tinta hover:bg-oro-claro',
    contornoClaro: 'border border-crema/40 text-crema hover:bg-crema hover:text-tinta',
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

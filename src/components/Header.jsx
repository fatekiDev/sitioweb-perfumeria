import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LINKS, SITE } from '../data/site'
import { useTienda } from '../context/Tienda'
import { IconoBolsa, IconoBuscar, IconoCorazon, IconoMenu } from './Iconos'

function BarraAvisos() {
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndice((i) => (i + 1) % SITE.avisos.length), 3500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative h-9 overflow-hidden bg-gradient-to-r from-noche via-fucsia/40 to-noche text-[10px] font-medium uppercase tracking-[0.12em] text-oro-claro sm:text-[11px] sm:tracking-[0.2em]">
      <AnimatePresence mode="wait">
        <motion.p
          key={indice}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 flex items-center justify-center truncate whitespace-nowrap px-4 text-center"
        >
          {SITE.avisos[indice]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

// Recreación del logo: monograma "AL" dorado en cursiva + "AURA LUX" en serif malva
export function Logo({ grande = false }) {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <span
        className={`texto-oro font-script ${grande ? 'text-6xl' : 'text-4xl md:text-5xl'} -mt-1 pr-1`}
        aria-hidden="true"
      >
        {SITE.monograma}
      </span>
      <span className="flex flex-col whitespace-nowrap">
        <span className={`font-logo ${grande ? 'text-3xl' : 'text-base md:text-xl'} font-semibold tracking-[0.14em] text-rosa`}>
          {SITE.nombre.toUpperCase()}
        </span>
        <span className="mt-1 text-[7px] font-semibold uppercase tracking-[0.28em] text-piedra md:text-[8px] md:tracking-[0.32em]">
          {SITE.rubro}
        </span>
      </span>
    </span>
  )
}

function BotonIcono({ etiqueta, contador, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-arena ${className}`}
    >
      {children}
      {contador > 0 && (
        <motion.span
          key={contador}
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-oro px-1 text-[10px] font-bold text-crema"
        >
          {contador}
        </motion.span>
      )}
    </button>
  )
}

export default function Header() {
  const { unidades, favoritos, setPanel, irACategoria } = useTienda()
  const [conScroll, setConScroll] = useState(false)

  useEffect(() => {
    const alScroll = () => setConScroll(window.scrollY > 40)
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      <BarraAvisos />
      <div
        className={`border-b transition-all duration-300 ${
          conScroll
            ? 'border-linea bg-crema/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-transparent bg-crema'
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">
          <div className="flex items-center gap-1 lg:hidden">
            <BotonIcono etiqueta="Abrir menú" onClick={() => setPanel('menu')}>
              <IconoMenu />
            </BotonIcono>
          </div>

          <a href="#inicio" aria-label={`${SITE.nombre}, ir al inicio`} className="lg:mr-6">
            <Logo />
          </a>

          <ul className="hidden flex-1 items-center gap-7 text-[13px] font-medium lg:flex">
            {LINKS.map((link) => (
              <li key={link.label}>
                {link.categoria ? (
                  <button
                    type="button"
                    onClick={() => irACategoria(link.categoria)}
                    className="group relative py-2"
                  >
                    {link.label}
                    <span className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-oro transition-transform duration-300 group-hover:scale-x-100" />
                  </button>
                ) : (
                  <a href={link.href} className="group relative py-2">
                    {link.label}
                    <span className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-oro transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setPanel('busqueda')}
              className="mr-2 hidden items-center gap-3 rounded-full border border-linea bg-arena/60 py-2 pl-4 pr-5 text-sm text-piedra transition-colors hover:border-tinta/30 xl:flex"
            >
              <IconoBuscar className="h-4 w-4" />
              Buscar perfumes, accesorios…
            </button>
            <BotonIcono
              etiqueta="Buscar"
              onClick={() => setPanel('busqueda')}
              className="xl:hidden"
            >
              <IconoBuscar />
            </BotonIcono>
            <BotonIcono
              etiqueta="Favoritos"
              contador={favoritos.length}
              onClick={() => setPanel('favoritos')}
              className="hidden sm:flex"
            >
              <IconoCorazon />
            </BotonIcono>
            <BotonIcono
              etiqueta="Abrir bolsa de compras"
              contador={unidades}
              onClick={() => setPanel('carrito')}
            >
              <IconoBolsa />
            </BotonIcono>
          </div>
        </nav>
      </div>
    </header>
  )
}

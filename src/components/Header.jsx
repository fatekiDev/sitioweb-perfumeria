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
    <div className="relative h-9 overflow-hidden bg-tinta text-[11px] font-medium uppercase tracking-[0.2em] text-crema/90">
      <AnimatePresence mode="wait">
        <motion.p
          key={indice}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 flex items-center justify-center px-4 text-center"
        >
          {SITE.avisos[indice]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export function Logo({ claro = false }) {
  return (
    <span className={`flex flex-col leading-none ${claro ? 'text-crema' : 'text-tinta'}`}>
      <span className="font-display text-[1.9rem] italic tracking-tight md:text-[2.1rem]">
        {SITE.nombre}
      </span>
      <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.38em] text-oro">
        {SITE.rubro}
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
          className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-oro px-1 text-[10px] font-bold text-white"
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
            ? 'border-linea bg-crema/85 shadow-[0_8px_30px_-12px_rgba(28,25,23,0.15)] backdrop-blur-xl'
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
                    <span className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-tinta transition-transform duration-300 group-hover:scale-x-100" />
                  </button>
                ) : (
                  <a href={link.href} className="group relative py-2">
                    {link.label}
                    <span className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-tinta transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setPanel('busqueda')}
              className="mr-2 hidden items-center gap-3 rounded-full border border-linea bg-white/60 py-2 pl-4 pr-5 text-sm text-piedra transition-colors hover:border-tinta/30 xl:flex"
            >
              <IconoBuscar className="h-4 w-4" />
              Buscar perfumes, joyas…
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

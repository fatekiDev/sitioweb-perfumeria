import { useRef } from 'react'
import { PRODUCTOS } from '../data/productos'
import ProductCard from './ProductCard'
import { Eyebrow, Reveal, Titulo } from './ui'
import { IconoFlecha } from './Iconos'

const DESTACADOS = PRODUCTOS.filter((p) => p.destacado)

export default function Destacados() {
  const pista = useRef(null)

  const mover = (direccion) => {
    const el = pista.current
    if (!el) return
    el.scrollBy({ left: direccion * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section id="destacados" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-4 md:px-8">
        <Reveal>
          <Eyebrow>Favoritos de Mair Aromas</Eyebrow>
          <Titulo className="mt-4">
            Lo que tenemos <span className="texto-oro italic">en tienda</span>
          </Titulo>
        </Reveal>
        <div className="hidden gap-2 md:flex">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => mover(dir)}
              aria-label={dir < 0 ? 'Anteriores' : 'Siguientes'}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-linea transition-colors hover:border-tinta hover:bg-tinta hover:text-crema"
            >
              <IconoFlecha className={`h-4 w-4 ${dir < 0 ? 'rotate-180' : ''}`} />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={pista}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 md:gap-6 md:scroll-px-8 md:px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {DESTACADOS.map((producto, i) => (
          <Reveal
            key={producto.id}
            delay={Math.min(i, 4) * 0.06}
            className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-[23%]"
          >
            <ProductCard producto={producto} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

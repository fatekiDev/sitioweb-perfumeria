import { CATEGORIAS, PRODUCTOS } from '../data/productos'
import { useTienda } from '../context/Tienda'
import { Eyebrow, Reveal, Titulo } from './ui'
import { IconoFlecha } from './Iconos'

// Las dos primeras categorías ocupan más espacio (bento)
const TAMANOS = [
  'col-span-2 row-span-2 md:col-span-2 md:row-span-2',
  'col-span-2 md:col-span-2 md:row-span-2',
  'col-span-1',
  'col-span-1',
  'col-span-1',
  'col-span-1',
]

export default function Categorias() {
  const { irACategoria } = useTienda()

  return (
    <section id="categorias" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>Comprar por categoría</Eyebrow>
          <Titulo className="mt-4">
            Encuentra <span className="texto-oro italic">tu estilo</span>
          </Titulo>
        </div>
        <p className="max-w-sm text-piedra">
          Del oud más intenso a los clásicos de diseñador, y accesorios para
          completar tu look. Todo en un solo lugar.
        </p>
      </Reveal>

      <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
        {CATEGORIAS.map((cat, i) => {
          const cantidad = PRODUCTOS.filter((p) => p.categoria === cat.id).length
          return (
            <Reveal key={cat.id} delay={i * 0.06} className={TAMANOS[i]}>
              <button
                type="button"
                onClick={() => irACategoria(cat.id)}
                className="group relative h-full w-full overflow-hidden rounded-3xl bg-arena text-left"
              >
                <img
                  src={cat.imagen}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white md:p-6">
                  <div>
                    <p className={`font-display leading-none ${i < 2 ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>
                      {cat.nombre}
                    </p>
                    <p className="mt-2 hidden text-xs text-white/80 sm:block">
                      {cat.bajada} · {cantidad} productos
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-all duration-300 group-hover:bg-oro group-hover:text-crema">
                    <IconoFlecha className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                  </span>
                </div>
              </button>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

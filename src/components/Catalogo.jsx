import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIAS, CATEGORIAS_PERFUME, PRODUCTOS, precioDesde, textoBuscable } from '../data/productos'
import { useTienda } from '../context/Tienda'
import { normalizar } from '../utils/formato'
import ProductCard from './ProductCard'
import { Eyebrow, Reveal, Titulo } from './ui'
import { IconoBuscar, IconoCerrar } from './Iconos'

const ORDENES = {
  relevancia: { label: 'Destacados', fn: (a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0) },
  menor: { label: 'Precio: menor a mayor', fn: (a, b) => precioDesde(a) - precioDesde(b) },
  mayor: { label: 'Precio: mayor a menor', fn: (a, b) => precioDesde(b) - precioDesde(a) },
  rating: { label: 'Mejor evaluados', fn: (a, b) => b.rating - a.rating },
}

const POR_PAGINA = 8

export default function Catalogo() {
  const { categoria, setCategoria } = useTienda()
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState('relevancia')
  const [genero, setGenero] = useState('Todos')
  const [visibles, setVisibles] = useState(POR_PAGINA)

  const filtrados = useMemo(() => {
    const q = normalizar(busqueda.trim())
    return PRODUCTOS.filter((p) => categoria === 'todos' || p.categoria === categoria)
      .filter((p) => genero === 'Todos' || !p.genero || p.genero === genero || p.genero === 'Unisex')
      .filter((p) => !q || textoBuscable(p).includes(q))
      .sort(ORDENES[orden].fn)
  }, [categoria, busqueda, orden, genero])

  const cambiarCategoria = (id) => {
    setCategoria(id)
    setVisibles(POR_PAGINA)
    if (!CATEGORIAS_PERFUME.includes(id)) setGenero('Todos')
  }

  const pestañas = [{ id: 'todos', nombre: 'Todo' }, ...CATEGORIAS]

  return (
    <section id="catalogo" className="bg-arena/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="text-center">
          <Eyebrow>Catálogo</Eyebrow>
          <Titulo className="mt-4">
            Encuentra <span className="italic">lo tuyo</span>
          </Titulo>
        </Reveal>

        {/* Pestañas de categoría */}
        <div className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:justify-center md:px-0">
          {pestañas.map((cat) => {
            const activa = categoria === cat.id
            const cantidad =
              cat.id === 'todos' ? PRODUCTOS.length : PRODUCTOS.filter((p) => p.categoria === cat.id).length
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => cambiarCategoria(cat.id)}
                aria-pressed={activa}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  activa ? 'text-crema' : 'text-tinta hover:bg-arena'
                }`}
              >
                {activa && (
                  <motion.span
                    layoutId="pestaña-activa"
                    className="absolute inset-0 rounded-full bg-oro"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  {cat.nombre} <span className="opacity-50">{cantidad}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Barra de herramientas */}
        <div className="mt-8 flex flex-col gap-3 border-y border-linea py-4 md:flex-row md:items-center md:justify-between">
          <label className="relative flex items-center md:w-80">
            <IconoBuscar className="pointer-events-none absolute left-4 h-4 w-4 text-piedra" />
            <span className="sr-only">Buscar en el catálogo</span>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value)
                setVisibles(POR_PAGINA)
              }}
              placeholder="Buscar por nombre, marca o nota…"
              className="w-full rounded-full border border-linea bg-crema py-2.5 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-piedra/70 focus:border-tinta/40"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIAS_PERFUME.includes(categoria) &&
              ['Todos', 'Mujer', 'Hombre', 'Unisex'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenero(g)}
                  aria-pressed={genero === g}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    genero === g ? 'border-tinta bg-tinta text-crema' : 'border-linea hover:border-tinta/40'
                  }`}
                >
                  {g}
                </button>
              ))}
            <label className="ml-auto flex items-center gap-2 text-xs text-piedra md:ml-2">
              Ordenar
              <select
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
                className="cursor-pointer rounded-full border border-linea bg-crema px-3 py-2 text-xs font-medium text-tinta outline-none focus:border-tinta/40"
              >
                {Object.entries(ORDENES).map(([id, o]) => (
                  <option key={id} value={id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-6 text-sm text-piedra">
          {filtrados.length} {filtrados.length === 1 ? 'producto' : 'productos'}
        </p>

        {/* Grilla */}
        {filtrados.length > 0 ? (
          <motion.div layout className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtrados.slice(0, visibles).map((producto) => (
                <motion.div
                  key={producto.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard producto={producto} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-linea py-16 text-center">
            <p className="font-display text-3xl">Sin resultados</p>
            <p className="mt-2 text-sm text-piedra">Prueba con otra búsqueda o categoría.</p>
            <button
              type="button"
              onClick={() => {
                setBusqueda('')
                cambiarCategoria('todos')
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-tinta px-5 py-2 text-sm"
            >
              <IconoCerrar className="h-4 w-4" /> Limpiar filtros
            </button>
          </div>
        )}

        {filtrados.length > visibles && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setVisibles((v) => v + POR_PAGINA)}
              className="rounded-full border border-tinta px-8 py-3.5 text-sm font-semibold transition-colors hover:bg-tinta hover:text-crema"
            >
              Ver más productos ({filtrados.length - visibles})
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

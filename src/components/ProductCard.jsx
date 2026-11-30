import { useTienda } from '../context/Tienda'
import { precioDesde } from '../data/productos'
import { precio } from '../utils/formato'
import { ImagenProducto } from './ui'
import { IconoCorazon, IconoMas } from './Iconos'

export default function ProductCard({ producto }) {
  const { setVistaRapida, favoritos, alternarFavorito, agregar } = useTienda()
  const esFavorito = favoritos.includes(producto.id)
  const variasOpciones = producto.variantes.length > 1
  const preciosDistintos = new Set(producto.variantes.map((v) => v.precio)).size > 1
  const desde = precioDesde(producto)

  // Si solo hay una opción se agrega directo; si no, abrimos la vista rápida
  const agregarRapido = () => {
    if (variasOpciones) setVistaRapida(producto)
    else agregar(producto, producto.variantes[0].label)
  }

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#ffffff,#f4ecee_75%)] ring-1 ring-linea transition-shadow duration-500 group-hover:ring-oro/40">
        <button
          type="button"
          onClick={() => setVistaRapida(producto)}
          className="block h-full w-full"
          aria-label={`Ver ${producto.nombre}`}
        >
          <ImagenProducto producto={producto} className="group-hover:scale-105" />
        </button>

        {producto.etiqueta && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
              producto.etiqueta.startsWith('-') ? 'bg-fucsia text-tinta' : 'bg-crema/90 text-oro backdrop-blur'
            }`}
          >
            {producto.etiqueta}
          </span>
        )}

        <button
          type="button"
          onClick={() => alternarFavorito(producto.id)}
          aria-label={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={esFavorito}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-crema/70 backdrop-blur transition-transform hover:scale-110"
        >
          <IconoCorazon
            className={`h-4 w-4 transition-colors ${esFavorito ? 'fill-oro text-oro' : 'text-tinta'}`}
          />
        </button>

        {/* Acción rápida: botón flotante en móvil, barra al hacer hover en desktop */}
        <button
          type="button"
          onClick={agregarRapido}
          aria-label={`Agregar ${producto.nombre} al pedido`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-oro text-crema shadow-lg md:hidden"
        >
          <IconoMas className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={agregarRapido}
          className="absolute inset-x-3 bottom-3 hidden translate-y-[130%] rounded-full bg-oro py-3 text-xs font-semibold uppercase tracking-widest text-crema transition-all duration-500 ease-out hover:bg-oro-claro group-hover:translate-y-0 md:block"
        >
          {variasOpciones ? 'Elegir opción' : 'Agregar al pedido'}
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-piedra">
          {producto.marca}
        </p>
        <button
          type="button"
          onClick={() => setVistaRapida(producto)}
          className="mt-1 text-left font-display text-xl leading-tight hover:text-oro md:text-[1.4rem]"
        >
          {producto.nombre}
        </button>
        <p className="mt-1 text-xs text-piedra">{producto.tipo}</p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm">
          {preciosDistintos && desde != null && <span className="text-piedra">Desde</span>}
          <span className={desde == null ? 'text-xs font-medium text-oro' : 'font-semibold'}>{precio(desde)}</span>
          {producto.precioAntes && (
            <span className="text-xs text-piedra line-through">{precio(producto.precioAntes)}</span>
          )}
        </p>
      </div>
    </article>
  )
}

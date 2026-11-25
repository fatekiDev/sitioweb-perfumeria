import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTienda } from '../context/Tienda'
import { esPerfume } from '../data/productos'
import { SITE, whatsappLink } from '../data/site'
import { precio } from '../utils/formato'
import { Estrellas, ImagenProducto } from './ui'
import { IconoCerrar, IconoCorazon, IconoMas, IconoMenos, IconoWhatsapp } from './Iconos'

const etiquetaOpcion = (producto) => {
  if (esPerfume(producto)) return 'Tamaño'
  if (producto.variantes[0].label.startsWith('Talla')) return 'Talla'
  if (producto.variantes[0].label.endsWith('cm')) return 'Largo'
  return 'Opción'
}

function Acordes({ acordes }) {
  return (
    <ul className="space-y-2">
      {acordes.map(([nombre, nivel], i) => (
        <li key={nombre} className="flex items-center gap-3 text-xs">
          <span className="w-28 shrink-0 text-piedra">{nombre}</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-arena">
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: `${nivel}%` }}
              transition={{ duration: 0.9, delay: 0.25 + i * 0.06, ease: 'easeOut' }}
              className="block h-full rounded-full bg-gradient-to-r from-oro-claro to-oro"
            />
          </span>
        </li>
      ))}
    </ul>
  )
}

function Contenido({ producto }) {
  const { agregar, favoritos, alternarFavorito, setVistaRapida } = useTienda()
  const [variante, setVariante] = useState(producto.variantes[producto.variantes.length > 2 ? 1 : 0].label)
  const [cantidad, setCantidad] = useState(1)
  const [pestaña, setPestaña] = useState(producto.notas ? 'notas' : 'detalles')

  const actual = producto.variantes.find((v) => v.label === variante)
  const esFavorito = favoritos.includes(producto.id)
  const unica = producto.variantes.length === 1

  const consulta = `Hola! Quiero consultar por ${producto.nombre} (${producto.marca})${unica ? '' : `, ${variante}`}.`

  return (
    <>
      <div className="relative aspect-square bg-[radial-gradient(circle_at_50%_40%,#2f1b28,#110d0f_75%)] md:aspect-auto md:min-h-[34rem]">
        <ImagenProducto producto={producto} tamano="grande" className="absolute inset-0" />
        {producto.etiqueta && (
          <span className="absolute left-5 top-5 rounded-full bg-crema/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
            {producto.etiqueta}
          </span>
        )}
      </div>

      <div className="flex flex-col p-6 md:p-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-oro">
          {producto.marca} · {producto.tipo}
        </p>
        <h3 id="vista-titulo" className="mt-3 font-display text-4xl leading-none md:text-5xl">
          {producto.nombre}
        </h3>
        <Estrellas rating={producto.rating} resenas={producto.resenas} className="mt-3" />

        <p className="mt-5 flex items-baseline gap-3">
          <span className="text-2xl font-semibold">{precio(actual.precio)}</span>
          {producto.precioAntes && (
            <span className="text-sm text-piedra line-through">{precio(producto.precioAntes)}</span>
          )}
        </p>
        <p className="mt-1 text-xs text-piedra">
          o {SITE.cuotas} cuotas sin interés de {precio(Math.round(actual.precio / SITE.cuotas))}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-piedra">{producto.descripcion}</p>

        {!unica && (
          <fieldset className="mt-6">
            <legend className="text-xs font-semibold uppercase tracking-widest">
              {etiquetaOpcion(producto)}: <span className="font-normal normal-case tracking-normal text-piedra">{variante}</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {producto.variantes.map((v) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setVariante(v.label)}
                  aria-pressed={variante === v.label}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    variante === v.label ? 'border-oro bg-oro text-crema' : 'border-linea hover:border-tinta/50'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-7 flex gap-3">
          <div className="flex items-center rounded-full border border-linea">
            <button
              type="button"
              onClick={() => setCantidad((c) => Math.max(1, c - 1))}
              aria-label="Restar uno"
              className="flex h-12 w-11 items-center justify-center"
            >
              <IconoMenos className="h-4 w-4" />
            </button>
            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">
              {cantidad}
            </span>
            <button
              type="button"
              onClick={() => setCantidad((c) => c + 1)}
              aria-label="Sumar uno"
              className="flex h-12 w-11 items-center justify-center"
            >
              <IconoMas className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              agregar(producto, variante, cantidad)
              setVistaRapida(null)
            }}
            className="flex-1 rounded-full bg-oro text-sm font-semibold text-crema transition-colors hover:bg-oro-claro"
          >
            Agregar a la bolsa
          </button>
          <button
            type="button"
            onClick={() => alternarFavorito(producto.id)}
            aria-label={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            aria-pressed={esFavorito}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-linea transition-colors hover:border-tinta/50"
          >
            <IconoCorazon className={`h-5 w-5 ${esFavorito ? 'fill-oro text-oro' : ''}`} />
          </button>
        </div>

        <a
          href={whatsappLink(consulta)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 py-3 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-500/10"
        >
          <IconoWhatsapp className="h-4 w-4" /> Consultar por WhatsApp
        </a>

        {/* Información extra */}
        <div className="mt-8 border-t border-linea pt-6">
          <div className="flex gap-6 text-xs font-semibold uppercase tracking-widest">
            {producto.notas && (
              <>
                <button type="button" onClick={() => setPestaña('notas')} className={pestaña === 'notas' ? '' : 'text-piedra/60'}>
                  Notas
                </button>
                <button type="button" onClick={() => setPestaña('acordes')} className={pestaña === 'acordes' ? '' : 'text-piedra/60'}>
                  Acordes
                </button>
              </>
            )}
            {producto.detalles && (
              <button type="button" onClick={() => setPestaña('detalles')} className={pestaña === 'detalles' ? '' : 'text-piedra/60'}>
                Detalles
              </button>
            )}
          </div>

          <div className="mt-5 min-h-32">
            {pestaña === 'notas' && producto.notas && (
              <dl className="space-y-3 text-sm">
                {[
                  ['Salida', producto.notas.salida],
                  ['Corazón', producto.notas.corazon],
                  ['Fondo', producto.notas.fondo],
                ].map(([titulo, lista]) => (
                  <div key={titulo} className="flex gap-4">
                    <dt className="w-20 shrink-0 text-piedra">{titulo}</dt>
                    <dd>{lista.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            )}
            {pestaña === 'acordes' && producto.acordes && <Acordes acordes={producto.acordes} />}
            {pestaña === 'detalles' && producto.detalles && (
              <ul className="space-y-2 text-sm">
                {producto.detalles.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="text-oro">✦</span> {d}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// Recibe el producto por props para que siga visible durante la animación de salida
export default function VistaRapida({ producto }) {
  const { setVistaRapida } = useTienda()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setVistaRapida(null)}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-tinta/40 backdrop-blur-sm md:items-center md:p-6"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="vista-titulo"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] bg-crema shadow-2xl md:grid-cols-2 md:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={() => setVistaRapida(null)}
          aria-label="Cerrar"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-crema/80 shadow transition-transform hover:rotate-90"
        >
          <IconoCerrar className="h-4 w-4" />
        </button>
        <Contenido key={producto.id} producto={producto} />
      </motion.div>
    </motion.div>
  )
}

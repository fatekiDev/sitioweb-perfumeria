import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTienda } from '../context/Tienda'
import { CATEGORIAS, PRODUCTOS, precioDesde, textoBuscable } from '../data/productos'
import { LINKS, SITE, whatsappLink } from '../data/site'
import { normalizar, precio } from '../utils/formato'
import { Logo } from './Header'
import { ImagenProducto } from './ui'
import {
  IconoBolsa,
  IconoBuscar,
  IconoCerrar,
  IconoCorazon,
  IconoFlecha,
  IconoInstagram,
  IconoMas,
  IconoMenos,
  IconoWhatsapp,
} from './Iconos'

const fondo = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

function Cajon({ titulo, lado = 'derecha', onCerrar, children, pie }) {
  const desde = lado === 'derecha' ? '100%' : '-100%'
  return (
    <motion.div {...fondo} className="fixed inset-0 z-[60] bg-tinta/40 backdrop-blur-sm" onClick={onCerrar}>
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        initial={{ x: desde }}
        animate={{ x: 0 }}
        exit={{ x: desde }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`absolute inset-y-0 flex w-full max-w-md flex-col bg-crema shadow-2xl ${
          lado === 'derecha' ? 'right-0' : 'left-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-linea px-6 py-5">
          <h2 className="font-display text-3xl">{titulo}</h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-arena"
          >
            <IconoCerrar />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
        {pie && <div className="border-t border-linea bg-arena/60 p-6">{pie}</div>}
      </motion.aside>
    </motion.div>
  )
}

function Vacio({ icono: Icono, titulo, texto }) {
  const { irACategoria } = useTienda()
  return (
    <div className="flex h-full flex-col items-center justify-center px-8 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-arena">
        <Icono className="h-7 w-7" />
      </span>
      <p className="mt-6 font-display text-3xl">{titulo}</p>
      <p className="mt-2 text-sm text-piedra">{texto}</p>
      <button
        type="button"
        onClick={() => irACategoria('todos')}
        className="mt-8 rounded-full bg-tinta px-6 py-3 text-sm font-semibold text-crema hover:bg-oro"
      >
        Ir al catálogo
      </button>
    </div>
  )
}

function Carrito() {
  const { items, subtotal, cambiarCantidad, setPanel, vaciar } = useTienda()
  const falta = Math.max(0, SITE.envioGratisDesde - subtotal)
  const progreso = Math.min(100, (subtotal / SITE.envioGratisDesde) * 100)

  const mensaje = [
    `Hola ${SITE.nombre}! Quiero hacer este pedido:`,
    '',
    ...items.map((i) => `• ${i.cantidad} x ${i.producto.nombre} (${i.variante}) — ${precio(i.precio * i.cantidad)}`),
    '',
    `Subtotal: ${precio(subtotal)}`,
  ].join('\n')

  return (
    <Cajon
      titulo={`Tu bolsa${items.length ? ` (${items.reduce((t, i) => t + i.cantidad, 0)})` : ''}`}
      onCerrar={() => setPanel(null)}
      pie={
        items.length > 0 && (
          <>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-piedra">Subtotal</span>
              <span className="text-2xl font-semibold">{precio(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-piedra">
              Envío y descuentos se calculan al confirmar el pedido.
            </p>
            <a
              href={whatsappLink(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-oro py-4 text-sm font-semibold text-crema transition-colors hover:bg-oro-claro"
            >
              <IconoWhatsapp className="h-4 w-4" /> Finalizar pedido por WhatsApp
            </a>
            <button
              type="button"
              onClick={vaciar}
              className="mt-3 w-full text-center text-xs text-piedra underline-offset-4 hover:underline"
            >
              Vaciar bolsa
            </button>
          </>
        )
      }
    >
      {items.length === 0 ? (
        <Vacio icono={IconoBolsa} titulo="Tu bolsa está vacía" texto="Descubre perfumes árabes, de diseñador y accesorios." />
      ) : (
        <>
          <div className="border-b border-linea px-6 py-4">
            <p className="text-xs">
              {falta > 0 ? (
                <>
                  Te faltan <strong>{precio(falta)}</strong> para el envío gratis
                </>
              ) : (
                <strong className="text-emerald-400">¡Tienes envío gratis! ✦</strong>
              )}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-arena">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-oro-claro to-oro"
                animate={{ width: `${progreso}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>

          <ul className="divide-y divide-linea px-6">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={`${item.id}-${item.variante}`}
                  layout
                  exit={{ opacity: 0, x: 40 }}
                  className="flex gap-4 py-5"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-arena">
                    <ImagenProducto producto={item.producto} className="!p-2" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-piedra">{item.producto.marca}</p>
                        <p className="font-display text-lg leading-tight">{item.producto.nombre}</p>
                        <p className="text-xs text-piedra">{item.variante}</p>
                      </div>
                      <p className="text-sm font-semibold">{precio(item.precio * item.cantidad)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-linea">
                        <button
                          type="button"
                          aria-label="Restar uno"
                          onClick={() => cambiarCantidad(item.id, item.variante, item.cantidad - 1)}
                          className="flex h-8 w-8 items-center justify-center"
                        >
                          <IconoMenos className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-semibold">{item.cantidad}</span>
                        <button
                          type="button"
                          aria-label="Sumar uno"
                          onClick={() => cambiarCantidad(item.id, item.variante, item.cantidad + 1)}
                          className="flex h-8 w-8 items-center justify-center"
                        >
                          <IconoMas className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(item.id, item.variante, 0)}
                        className="text-xs text-piedra underline-offset-4 hover:underline"
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </>
      )}
    </Cajon>
  )
}

function Favoritos() {
  const { favoritos, alternarFavorito, setPanel, setVistaRapida } = useTienda()
  const lista = PRODUCTOS.filter((p) => favoritos.includes(p.id))

  return (
    <Cajon titulo="Favoritos" onCerrar={() => setPanel(null)}>
      {lista.length === 0 ? (
        <Vacio
          icono={IconoCorazon}
          titulo="Aún no tienes favoritos"
          texto="Toca el corazón de un producto para guardarlo aquí."
        />
      ) : (
        <ul className="divide-y divide-linea px-6">
          {lista.map((p) => (
            <li key={p.id} className="flex items-center gap-4 py-5">
              <button
                type="button"
                onClick={() => {
                  setPanel(null)
                  setVistaRapida(p)
                }}
                className="flex flex-1 items-center gap-4 text-left"
              >
                <span className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-arena">
                  <ImagenProducto producto={p} className="!p-2" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-widest text-piedra">{p.marca}</span>
                  <span className="block font-display text-lg leading-tight">{p.nombre}</span>
                  <span className="block text-sm font-semibold">{precio(precioDesde(p))}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => alternarFavorito(p.id)}
                aria-label="Quitar de favoritos"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-arena"
              >
                <IconoCerrar className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Cajon>
  )
}

function Busqueda() {
  const { setPanel, setVistaRapida, irACategoria } = useTienda()
  const [texto, setTexto] = useState('')
  const entrada = useRef(null)

  useEffect(() => {
    entrada.current?.focus()
  }, [])

  const q = normalizar(texto.trim())
  const resultados = q ? PRODUCTOS.filter((p) => textoBuscable(p).includes(q)).slice(0, 6) : []
  const sugerencias = ['Oud', 'Vainilla', 'Árabe', 'Fresco', 'Regalo', 'Armani']

  return (
    <motion.div {...fondo} className="fixed inset-0 z-[60] bg-tinta/40 backdrop-blur-sm" onClick={() => setPanel(null)}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Buscar"
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        exit={{ y: '-100%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-crema shadow-2xl"
      >
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-6 md:px-8">
          <div className="flex items-center gap-3 border-b-2 border-tinta pb-3">
            <IconoBuscar className="h-6 w-6 shrink-0" />
            <input
              ref={entrada}
              type="search"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="¿Qué estás buscando?"
              aria-label="Buscar productos"
              className="w-full bg-transparent font-display text-3xl outline-none placeholder:text-piedra/50 md:text-4xl"
            />
            <button
              type="button"
              onClick={() => setPanel(null)}
              aria-label="Cerrar búsqueda"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-arena"
            >
              <IconoCerrar />
            </button>
          </div>

          {!q && (
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-piedra">Búsquedas populares</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sugerencias.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTexto(s)}
                    className="rounded-full border border-linea px-4 py-2 text-sm hover:border-tinta/50"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-piedra">Categorías</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CATEGORIAS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => irACategoria(c.id)}
                    className="rounded-full bg-arena px-4 py-2 text-sm hover:bg-linea"
                  >
                    {c.nombre}
                  </button>
                ))}
              </div>
            </div>
          )}

          {q && resultados.length === 0 && (
            <p className="mt-8 text-piedra">No encontramos resultados para “{texto}”.</p>
          )}

          {resultados.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {resultados.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setPanel(null)
                      setVistaRapida(p)
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl p-2 text-left transition-colors hover:bg-arena"
                  >
                    <span className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-arena">
                      <ImagenProducto producto={p} className="!p-1.5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[10px] uppercase tracking-widest text-piedra">{p.marca}</span>
                      <span className="block font-display text-lg leading-tight">{p.nombre}</span>
                    </span>
                    <span className="text-sm font-semibold">{precio(precioDesde(p))}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function MenuMovil() {
  const { setPanel, irACategoria } = useTienda()
  return (
    <Cajon titulo={<Logo />} lado="izquierda" onCerrar={() => setPanel(null)}>
      <ul className="px-6 py-4">
        {LINKS.map((link, i) => (
          <motion.li
            key={link.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            className="border-b border-linea"
          >
            {link.categoria ? (
              <button
                type="button"
                onClick={() => irACategoria(link.categoria)}
                className="flex w-full items-center justify-between py-4 font-display text-3xl"
              >
                {link.label} <IconoFlecha className="h-4 w-4 text-piedra" />
              </button>
            ) : (
              <a
                href={link.href}
                onClick={() => setPanel(null)}
                className="flex items-center justify-between py-4 font-display text-3xl"
              >
                {link.label} <IconoFlecha className="h-4 w-4 text-piedra" />
              </a>
            )}
          </motion.li>
        ))}
      </ul>
      <div className="flex gap-3 px-6 py-6">
        <button
          type="button"
          onClick={() => setPanel('favoritos')}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-linea py-3 text-sm"
        >
          <IconoCorazon className="h-4 w-4" /> Favoritos
        </button>
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-linea py-3 text-sm"
        >
          <IconoInstagram className="h-4 w-4" /> Instagram
        </a>
      </div>
    </Cajon>
  )
}

function Aviso() {
  const { aviso, setPanel } = useTienda()
  return (
    <AnimatePresence>
      {aviso && (
        <motion.div
          key={aviso.id}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          role="status"
          className="fixed inset-x-4 bottom-5 z-[80] mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-tinta p-3 pr-4 text-crema shadow-2xl"
        >
          <span className="h-12 w-11 shrink-0 overflow-hidden rounded-lg bg-arena">
            <ImagenProducto producto={aviso.producto} className="!p-1" />
          </span>
          <span className="flex-1 text-sm">
            <span className="block text-xs text-crema/60">Agregado a tu bolsa</span>
            {aviso.producto.nombre}
          </span>
          <button
            type="button"
            onClick={() => setPanel('carrito')}
            className="rounded-full bg-crema px-4 py-2 text-xs font-semibold text-tinta hover:bg-oro-claro"
          >
            Ver bolsa
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Paneles() {
  const { panel } = useTienda()
  return (
    <>
      <AnimatePresence>
        {panel === 'carrito' && <Carrito key="carrito" />}
        {panel === 'favoritos' && <Favoritos key="favoritos" />}
        {panel === 'busqueda' && <Busqueda key="busqueda" />}
        {panel === 'menu' && <MenuMovil key="menu" />}
      </AnimatePresence>
      <Aviso />
    </>
  )
}

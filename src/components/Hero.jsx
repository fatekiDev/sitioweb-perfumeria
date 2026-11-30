import { motion } from 'framer-motion'
import { PRODUCTOS, foto, precioDesde } from '../data/productos'
import { SITE } from '../data/site'
import { useTienda } from '../context/Tienda'
import { precio } from '../utils/formato'
import { Boton, Eyebrow, ImagenProducto } from './ui'
import { IconoFlecha } from './Iconos'

// "¡Ya lo tenemos en Castro!": lo último que anunció la tienda
const ESTRELLA = PRODUCTOS.find((p) => p.id === 'crystal-emerald')

const aparecer = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

function SelloGiratorio() {
  const texto = `Perfumes · Carteras · Relojes · ${SITE.nombre} · `
  return (
    <div className="pointer-events-none absolute -left-8 top-10 hidden h-28 w-28 md:block">
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_10px_20px_rgba(46,38,41,0.12)]"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="circulo" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" className="fill-crema" />
        <text className="fill-tinta text-[8px] font-semibold uppercase tracking-[0.16em]">
          <textPath href="#circulo" textLength="236" lengthAdjust="spacing">
            {texto}
          </textPath>
        </text>
      </motion.svg>
      <span className="texto-oro absolute inset-0 flex items-center justify-center font-script text-4xl">M</span>
    </div>
  )
}

export default function Hero() {
  const { irACategoria, setVistaRapida } = useTienda()

  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Halos de color de fondo */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-fucsia/60 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-turquesa/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Texto */}
        <div>
          <motion.div {...aparecer(0)}>
            <Eyebrow>Perfumería y boutique · Castro, Chiloé</Eyebrow>
          </motion.div>

          <motion.h1
            {...aparecer(0.08)}
            className="mt-6 font-display text-[3.4rem] leading-[0.95] tracking-tight sm:text-7xl lg:text-[6rem]"
          >
            Verte y sentirte
            <br />
            <span className="texto-oro font-script text-[4.4rem] leading-[1.1] sm:text-8xl lg:text-[8rem]">bien.</span>
          </motion.h1>

          <motion.p {...aparecer(0.16)} className="mt-6 max-w-md text-base leading-relaxed text-piedra md:text-lg">
            Perfumes de diseñador y nicho, carteras, relojes y maquillaje en el
            corazón de Castro. Exclusividad y buenos precios, con la asesoría de
            siempre.
          </motion.p>

          <motion.div {...aparecer(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Boton onClick={() => irACategoria('disenador')}>
              Ver perfumes <IconoFlecha className="h-4 w-4" />
            </Boton>
            <Boton variante="contorno" onClick={() => irACategoria('regalos')}>
              Sets de regalo
            </Boton>
          </motion.div>

          <motion.dl
            {...aparecer(0.32)}
            className="mt-12 grid max-w-md grid-cols-3 divide-x divide-linea border-y border-linea py-5 text-center"
          >
            {[
              ['7 días', 'abierto'],
              ['Serrano', '456, Castro'],
              ['Gift card', 'monto libre'],
            ].map(([valor, texto]) => (
              <div key={texto} className="px-2">
                <dt className="sr-only">{texto}</dt>
                <dd className="font-display text-2xl md:text-3xl">{valor}</dd>
                <dd className="mt-1 text-[11px] uppercase tracking-widest text-piedra">{texto}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Collage */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-arena ring-2 ring-turquesa/50 ring-offset-8 ring-offset-crema"
          >
            <img
              src={foto('1721068642990-09a06f8fe261', 1100)}
              alt="Frascos de perfume sobre seda"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </motion.div>

          <SelloGiratorio />

          {/* Tarjeta flotante del perfume */}
          <motion.button
            type="button"
            onClick={() => setVistaRapida(ESTRELLA)}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="absolute -bottom-6 left-0 w-[46%] max-w-[15rem] rounded-3xl border border-linea bg-crema/90 p-3 text-left shadow-[0_30px_60px_-20px_rgba(46,38,41,0.35)] backdrop-blur-xl"
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#ffffff,#e8f4f2_75%)]">
              <ImagenProducto producto={ESTRELLA} mini className="!p-6" />
            </div>
            <div className="px-1.5 pb-1 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-oro">
                ¡Ya llegó a Castro!
              </p>
              <p className="mt-1 font-display text-lg leading-tight">
                {ESTRELLA.marca} {ESTRELLA.nombre}
              </p>
              <p className="mt-1 text-xs text-piedra">{precio(precioDesde(ESTRELLA))}</p>
            </div>
          </motion.button>

          {/* Chip */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute right-3 top-[58%] flex items-center gap-2 rounded-full bg-tinta px-4 py-2.5 text-xs font-medium text-crema shadow-xl md:right-[-1rem]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Te asesoramos por WhatsApp
          </motion.div>
        </div>
      </div>
    </section>
  )
}

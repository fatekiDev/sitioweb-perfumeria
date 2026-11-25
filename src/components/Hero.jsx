import { motion } from 'framer-motion'
import { PRODUCTOS, foto, precioDesde } from '../data/productos'
import { SITE } from '../data/site'
import { useTienda } from '../context/Tienda'
import { precio } from '../utils/formato'
import { Boton, Eyebrow } from './ui'
import { IconoEstrella, IconoFlecha } from './Iconos'

const ESTRELLA = PRODUCTOS.find((p) => p.id === 'scandal-pour-homme')

const aparecer = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

function SelloGiratorio() {
  const texto = `${SITE.rubro} · Desde 2014 · ${SITE.nombre} · `
  return (
    <div className="pointer-events-none absolute -left-8 top-10 hidden h-28 w-28 md:block">
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="circulo" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" className="fill-crema" />
        <text className="fill-tinta text-[8.6px] font-semibold uppercase tracking-[0.18em]">
          <textPath href="#circulo" textLength="236" lengthAdjust="spacing">
            {texto}
          </textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-3xl italic text-oro">
        N
      </span>
    </div>
  )
}

export default function Hero() {
  const { irACategoria, setVistaRapida } = useTienda()

  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Halo de color de fondo */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-oro-claro/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Texto */}
        <div>
          <motion.div {...aparecer(0)}>
            <Eyebrow>Temporada de regalos · Nueva colección</Eyebrow>
          </motion.div>

          <motion.h1
            {...aparecer(0.08)}
            className="mt-6 font-display text-[3.6rem] leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.4rem]"
          >
            El arte de
            <br />
            <span className="italic text-oro">dejar huella.</span>
          </motion.h1>

          <motion.p {...aparecer(0.16)} className="mt-7 max-w-md text-base leading-relaxed text-piedra md:text-lg">
            Perfumes de diseñador y nicho, joyas en oro y plata, y regalos
            pensados al detalle. Asesoría personal en tienda y por WhatsApp.
          </motion.p>

          <motion.div {...aparecer(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Boton onClick={() => irACategoria('perfumes')}>
              Explorar perfumes <IconoFlecha className="h-4 w-4" />
            </Boton>
            <Boton variante="contorno" onClick={() => irACategoria('joyeria')}>
              Ver joyería
            </Boton>
          </motion.div>

          <motion.dl
            {...aparecer(0.32)}
            className="mt-12 grid max-w-md grid-cols-3 divide-x divide-linea border-y border-linea py-5 text-center"
          >
            {[
              ['+300', 'fragancias'],
              ['4,9', 'en reseñas'],
              ['24 h', 'despacho RM'],
            ].map(([valor, texto]) => (
              <div key={texto} className="px-2">
                <dt className="sr-only">{texto}</dt>
                <dd className="flex items-center justify-center gap-1 font-display text-3xl">
                  {valor}
                  {texto === 'en reseñas' && <IconoEstrella className="h-4 w-4 text-oro" />}
                </dd>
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
            className="ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-arena"
          >
            <img
              src={foto('1585960622850-ed33c41d6418', 1100)}
              alt="Mujer usando un collar dorado"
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
            className="absolute -bottom-6 left-0 w-[46%] max-w-[15rem] rounded-3xl border border-white/70 bg-white/70 p-3 text-left shadow-[0_30px_60px_-20px_rgba(28,25,23,0.35)] backdrop-blur-xl"
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-b from-arena to-oro-claro/40">
              <img
                src={ESTRELLA.imagen}
                alt=""
                className="h-full w-full object-contain p-4 drop-shadow-[0_14px_18px_rgba(28,25,23,0.25)]"
              />
            </div>
            <div className="px-1.5 pb-1 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-oro">
                El más vendido
              </p>
              <p className="mt-1 font-display text-lg leading-tight">{ESTRELLA.nombre}</p>
              <p className="mt-1 text-xs text-piedra">
                Desde <span className="font-semibold text-tinta">{precio(precioDesde(ESTRELLA))}</span>
              </p>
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
            Asesoría en línea ahora
          </motion.div>
        </div>
      </div>
    </section>
  )
}

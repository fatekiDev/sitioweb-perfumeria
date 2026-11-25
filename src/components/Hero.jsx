import { motion } from 'framer-motion'
import { PRODUCTOS, foto, precioDesde } from '../data/productos'
import { SITE } from '../data/site'
import { useTienda } from '../context/Tienda'
import { precio } from '../utils/formato'
import { Boton, Eyebrow } from './ui'
import { IconoFlecha } from './Iconos'

const ESTRELLA = PRODUCTOS.find((p) => p.id === 'liquid-brun')

const aparecer = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

function SelloGiratorio() {
  const texto = `Árabes · Diseñador · Nicho · ${SITE.nombre} · `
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
      <span className="texto-oro absolute inset-0 flex items-center justify-center font-script text-3xl">
        {SITE.monograma}
      </span>
    </div>
  )
}

export default function Hero() {
  const { irACategoria, setVistaRapida } = useTienda()

  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Halo de color de fondo */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-fucsia/25 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Texto */}
        <div>
          <motion.div {...aparecer(0)}>
            <Eyebrow>Perfumes árabes · Diseñador · Nicho</Eyebrow>
          </motion.div>

          <motion.h1
            {...aparecer(0.08)}
            className="mt-6 font-display text-[3.6rem] leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.4rem]"
          >
            Tu aura,
            <br />
            <span className="texto-oro italic">tu sello.</span>
          </motion.h1>

          <motion.p {...aparecer(0.16)} className="mt-7 max-w-md text-base leading-relaxed text-piedra md:text-lg">
            Más de 150 fragancias árabes, de diseñador y de nicho, accesorios
            con estilo y los mejores precios. Envíos a todo Chile.
          </motion.p>

          <motion.div {...aparecer(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Boton onClick={() => irACategoria('arabes')}>
              Ver perfumes árabes <IconoFlecha className="h-4 w-4" />
            </Boton>
            <Boton variante="contorno" onClick={() => irACategoria('accesorios')}>
              Accesorios
            </Boton>
          </motion.div>

          <motion.dl
            {...aparecer(0.32)}
            className="mt-12 grid max-w-md grid-cols-3 divide-x divide-linea border-y border-linea py-5 text-center"
          >
            {[
              ['+150', 'fragancias'],
              ['3', 'estilos'],
              ['Chile', 'envíos'],
            ].map(([valor, texto]) => (
              <div key={texto} className="px-2">
                <dt className="sr-only">{texto}</dt>
                <dd className="flex items-center justify-center gap-1 font-display text-3xl">
                  {valor}
                  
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
            className="ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-arena ring-1 ring-oro/30 ring-offset-8 ring-offset-crema"
          >
            <img
              src={foto('1772191399367-91ed8d95664b', 1100)}
              alt="Frasco de perfume iluminado con luz cálida"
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
            className="absolute -bottom-6 left-0 w-[46%] max-w-[15rem] rounded-3xl border border-linea bg-arena/80 p-3 text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-b from-noche to-fucsia/30">
              <img
                src={ESTRELLA.imagen}
                alt=""
                className="h-full w-full object-contain p-4 drop-shadow-[0_14px_18px_rgba(0,0,0,0.6)]"
              />
            </div>
            <div className="px-1.5 pb-1 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-oro">
                Destacado
              </p>
              <p className="mt-1 font-display text-lg leading-tight">{ESTRELLA.nombre}</p>
              <p className="mt-1 text-xs text-piedra">
                {ESTRELLA.variantes.length > 1 && 'Desde '}
                <span className="font-semibold text-tinta">{precio(precioDesde(ESTRELLA))}</span>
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
            Te asesoramos por WhatsApp
          </motion.div>
        </div>
      </div>
    </section>
  )
}

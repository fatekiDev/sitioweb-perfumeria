import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { QUIZ } from '../data/contenido'
import { PRODUCTOS, esPerfume } from '../data/productos'
import ProductCard from './ProductCard'
import { Eyebrow, Reveal, Titulo } from './ui'
import { IconoFlecha } from './Iconos'

const FAMILIAS = {
  'Dulce y cálido': ['Dulce'],
  'Fresco y limpio': ['Fresco', 'Amaderado'],
  'Floral y suave': ['Floral', 'Fresco'],
  'Intenso y especiado': ['Especiado', 'Amaderado', 'Dulce'],
}

// Puntaje simple: familia pesa más que género y ocasión
function recomendar({ genero, familia, ocasion }) {
  const generoBuscado = genero?.includes('mujer') ? 'Mujer' : genero?.includes('hombre') ? 'Hombre' : null
  const ocasionBuscada = ocasion === 'Día a día' ? 'Día' : 'Noche'

  return PRODUCTOS.filter(esPerfume)
    .map((p) => {
      let puntos = 0
      if (FAMILIAS[familia]?.includes(p.familia)) puntos += FAMILIAS[familia].indexOf(p.familia) === 0 ? 4 : 3
      if (generoBuscado && p.genero === generoBuscado) puntos += 2
      if (generoBuscado && p.genero === 'Unisex') puntos += 1
      if (generoBuscado && p.genero !== generoBuscado && p.genero !== 'Unisex') puntos -= 3
      if (p.ocasion === ocasionBuscada) puntos += 1
      return { p, puntos: puntos + (p.destacado ? 0.1 : 0) }
    })
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 3)
    .map((r) => r.p)
}

export default function Quiz() {
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState({})
  const terminado = paso >= QUIZ.length

  const responder = (id, opcion) => {
    setRespuestas((r) => ({ ...r, [id]: opcion }))
    setPaso((p) => p + 1)
  }

  const reiniciar = () => {
    setRespuestas({})
    setPaso(0)
  }

  return (
    <section id="quiz" className="relative overflow-hidden bg-arena py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-fucsia/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <Eyebrow>Test olfativo · 30 segundos</Eyebrow>
          <Titulo className="mt-4">
            Encuentra tu <span className="texto-oro italic">aroma ideal</span>
          </Titulo>
          <p className="mt-6 max-w-sm leading-relaxed text-piedra">
            Responde tres preguntas y te recomendamos fragancias de nuestra
            tienda que van contigo. Luego ven a probarlas a Serrano 456.
          </p>

          {/* Progreso */}
          <div className="mt-10 flex gap-2" aria-hidden="true">
            {QUIZ.map((q, i) => (
              <span key={q.id} className="h-1 flex-1 overflow-hidden rounded-full bg-linea">
                <motion.span
                  className="block h-full bg-oro"
                  animate={{ width: paso > i ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-piedra">
            {terminado ? 'Listo ✦' : `Pregunta ${paso + 1} de ${QUIZ.length}`}
          </p>
        </Reveal>

        <div className="min-h-[26rem]">
          <AnimatePresence mode="wait">
            {!terminado ? (
              <motion.div
                key={paso}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[2rem] bg-crema p-6 shadow-[0_30px_60px_-30px_rgba(46,38,41,0.3)] md:p-10"
              >
                <p className="font-display text-3xl md:text-4xl">{QUIZ[paso].pregunta}</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {QUIZ[paso].opciones.map((opcion) => (
                    <button
                      key={opcion}
                      type="button"
                      onClick={() => responder(QUIZ[paso].id, opcion)}
                      className="group flex items-center justify-between rounded-2xl border border-linea bg-arena/60 px-5 py-5 text-left text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-oro hover:bg-oro hover:text-crema"
                    >
                      {opcion}
                      <IconoFlecha className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
                {paso > 0 && (
                  <button
                    type="button"
                    onClick={() => setPaso((p) => p - 1)}
                    className="mt-6 text-xs text-piedra underline-offset-4 hover:underline"
                  >
                    ← Volver
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="resultado"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-[2rem] bg-crema p-5 shadow-[0_30px_60px_-30px_rgba(46,38,41,0.3)] md:p-8"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <p className="font-display text-3xl md:text-4xl">
                    Tus fragancias <span className="texto-oro italic">recomendadas</span>
                  </p>
                  <button
                    type="button"
                    onClick={reiniciar}
                    className="rounded-full border border-tinta px-5 py-2 text-xs font-semibold hover:bg-tinta hover:text-crema"
                  >
                    Repetir test
                  </button>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                  {recomendar(respuestas).map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.1 }}
                      className={i === 2 ? 'hidden md:block' : ''}
                    >
                      <ProductCard producto={p} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

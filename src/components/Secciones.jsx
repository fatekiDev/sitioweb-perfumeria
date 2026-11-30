import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTienda } from '../context/Tienda'
import { BENEFICIOS } from '../data/contenido'
import { PRODUCTOS, foto } from '../data/productos'
import { SITE, whatsappLink } from '../data/site'
import { Boton, Eyebrow, Reveal, Titulo } from './ui'
import { IconoFlecha, IconoInstagram, IconoRegalo, IconoReloj, IconoUbicacion, IconoWhatsapp } from './Iconos'

const ICONOS = { ubicacion: IconoUbicacion, reloj: IconoReloj, regalo: IconoRegalo, whatsapp: IconoWhatsapp }

export function Beneficios() {
  return (
    <section aria-label="Beneficios" className="mx-auto max-w-7xl px-4 md:px-8">
      <ul className="grid grid-cols-2 gap-y-8 py-12 md:grid-cols-4 md:py-16">
        {BENEFICIOS.map((b, i) => {
          const Icono = ICONOS[b.icono]
          return (
            <Reveal as="li" key={b.titulo} delay={i * 0.06} className="flex flex-col items-center gap-3 px-3 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-turquesa/50 bg-turquesa/10">
                <Icono className="h-6 w-6 text-oro" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{b.titulo}</span>
                <span className="block text-xs text-piedra">{b.texto}</span>
              </span>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}

// Banner de regalos: sets armados y gift card
export function Regalos() {
  const { setVistaRapida, irACategoria } = useTienda()
  const giftCard = PRODUCTOS.find((p) => p.id === 'gift-card')

  return (
    <section className="grano relative overflow-hidden bg-noche text-tinta">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3 aspect-[3/4] overflow-hidden rounded-3xl">
              <img src={foto('1674620213535-9b2a2553ef40', 900)} alt="Cajas de regalo con cinta" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-2 flex flex-col gap-3 pt-12">
              <div className="aspect-[3/4] overflow-hidden rounded-3xl">
                <img src={foto('1638295916768-459f6cf440bc', 600)} alt="Frasco de perfume" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex aspect-square flex-col items-center justify-center rounded-3xl bg-crema p-4 text-center shadow-[0_20px_40px_-20px_rgba(46,38,41,0.3)]">
                <span className="font-script text-4xl text-rosa">Gift card</span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-oro">El monto lo defines tú</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <Eyebrow>Para esa persona especial</Eyebrow>
          <Titulo className="mt-5 md:text-7xl">
            Regalos <span className="texto-oro font-script">con cariño</span>
          </Titulo>
          <p className="mt-6 max-w-md leading-relaxed text-tinta/70">
            Nuestros sets de regalo vienen listos, bonitos y con cariño. Y si no
            sabes qué regalar, llévate una gift card: el monto lo defines tú.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-tinta/80">
            {['Sets de regalo armados en tienda', 'Gift cards con el monto que quieras', 'Te ayudamos a elegir por WhatsApp'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="text-oro">✦</span> {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Boton onClick={() => irACategoria('regalos')}>
              Ver sets de regalo <IconoFlecha className="h-4 w-4" />
            </Boton>
            <Boton variante="contorno" onClick={() => setVistaRapida(giftCard)}>
              Gift card
            </Boton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Tienda() {
  return (
    <section id="tienda" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <div className="grid overflow-hidden rounded-[2rem] bg-arena lg:grid-cols-2">
        <Reveal className="relative min-h-80">
          <img
            src={foto('1705899844877-81bb0a0665c1', 1200)}
            alt="Perfumes en una vitrina"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <div className="p-8 md:p-14">
          <Eyebrow>Visítanos</Eyebrow>
          <Titulo className="mt-4">
            Ven a <span className="texto-oro font-script">probarlos</span>
          </Titulo>
          <p className="mt-5 max-w-md text-piedra">
            Estamos en el corazón de Castro. Prueba tus fragancias con calma,
            recibe asesoría y retira tus pedidos.
          </p>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest">
                <IconoUbicacion className="h-4 w-4 text-oro" /> Dirección
              </dt>
              <dd className="mt-3 text-sm">
                {SITE.tienda.direccion}, {SITE.tienda.comuna}
                <br />
                <span className="text-piedra">{SITE.tienda.referencia}</span>
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest">
                <IconoReloj className="h-4 w-4 text-oro" /> Horario
              </dt>
              <dd className="mt-3 space-y-1 text-sm">
                {SITE.tienda.horario.map(([dia, hora]) => (
                  <p key={dia} className="flex justify-between gap-4">
                    <span className="text-piedra">{dia}</span> {hora}
                  </p>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Boton as="a" href={SITE.tienda.mapa} target="_blank" rel="noopener noreferrer">
              Cómo llegar <IconoFlecha className="h-4 w-4" />
            </Boton>
            <Boton as="a" variante="contorno" href={whatsappLink(`Hola ${SITE.nombre}! Tengo una consulta.`)} target="_blank" rel="noopener noreferrer">
              <IconoWhatsapp className="h-4 w-4" /> Escríbenos
            </Boton>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Newsletter() {
  const [enviado, setEnviado] = useState(false)

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8 md:pb-28">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-linea bg-noche px-6 py-14 text-center md:px-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-turquesa/20 blur-3xl" />
        <Eyebrow>Novedades {SITE.nombre}</Eyebrow>
        <p className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
          Entérate primero de lo que <span className="texto-oro font-script">llega a Castro</span>
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm text-piedra">
          Nuevos perfumes, sets de regalo y fechas especiales. También puedes
          seguirnos en{' '}
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-oro underline-offset-4 hover:underline">
            <IconoInstagram className="h-3.5 w-3.5" /> {SITE.instagramUsuario}
          </a>
          .
        </p>
        {enviado ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 font-display text-2xl text-oro"
          >
            ¡Listo! Te avisaremos de las novedades ✦
          </motion.p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setEnviado(true) // Demo: aquí se conectaría el servicio de correos
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <label className="sr-only" htmlFor="correo-club">
              Tu correo
            </label>
            <input
              id="correo-club"
              type="email"
              required
              placeholder="tu@correo.cl"
              className="flex-1 rounded-full border border-linea bg-crema px-5 py-3.5 text-sm outline-none focus:border-tinta/40"
            />
            <Boton as="button" type="submit">
              Suscribirme
            </Boton>
          </form>
        )}
      </Reveal>
    </section>
  )
}

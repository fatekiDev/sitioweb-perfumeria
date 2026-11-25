import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTienda } from '../context/Tienda'
import { BENEFICIOS, RESENAS } from '../data/contenido'
import { PRODUCTOS, foto } from '../data/productos'
import { SITE, whatsappLink } from '../data/site'
import { Boton, Eyebrow, Reveal, Titulo } from './ui'
import {
  IconoCamion,
  IconoEstrella,
  IconoFlecha,
  IconoRegalo,
  IconoReloj,
  IconoSello,
  IconoTarjeta,
  IconoUbicacion,
  IconoWhatsapp,
} from './Iconos'

const ICONOS = { camion: IconoCamion, sello: IconoSello, tarjeta: IconoTarjeta, regalo: IconoRegalo }

export function Beneficios() {
  return (
    <section aria-label="Beneficios" className="mx-auto max-w-7xl px-4 md:px-8">
      <ul className="grid grid-cols-2 gap-y-8 py-12 md:grid-cols-4 md:py-16">
        {BENEFICIOS.map((b, i) => {
          const Icono = ICONOS[b.icono]
          return (
            <Reveal as="li" key={b.titulo} delay={i * 0.06} className="flex flex-col items-center gap-3 px-3 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-linea">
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

// Banner oscuro para la campaña de regalos
export function Regalos() {
  const { setVistaRapida, irACategoria } = useTienda()
  const set = PRODUCTOS.find((p) => p.id === 'set-el-ella')

  return (
    <section className="grano relative overflow-hidden bg-noche text-crema">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3 aspect-[3/4] overflow-hidden rounded-3xl">
              <img src={foto('1674620213535-9b2a2553ef40', 900)} alt="Cajas de regalo con cinta dorada" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-2 flex flex-col gap-3 pt-12">
              <div className="aspect-square overflow-hidden rounded-3xl">
                <img src={foto('1617038220319-276d3cfab638', 600)} alt="Argollas doradas" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-3xl">
                <img src={foto('1638295916768-459f6cf440bc', 600)} alt="Frasco de perfume ámbar" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <Eyebrow className="!text-oro-claro">Temporada de regalos</Eyebrow>
          <Titulo className="mt-5 md:text-7xl">
            Regalos que <span className="italic text-oro-claro">se recuerdan</span>
          </Titulo>
          <p className="mt-6 max-w-md leading-relaxed text-crema/70">
            Combina una fragancia con una joya y nosotros hacemos el resto:
            envoltorio artesanal, tarjeta escrita a mano y despacho el mismo día
            en Santiago.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-crema/80">
            {['Envoltorio de regalo sin costo', 'Cambios hasta 30 días después', 'Gift cards desde $20.000'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="text-oro-claro">✦</span> {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Boton variante="claro" onClick={() => setVistaRapida(set)}>
              Ver Set Él & Ella <IconoFlecha className="h-4 w-4" />
            </Boton>
            <Boton variante="contornoClaro" onClick={() => irACategoria('regalos')}>
              Todos los regalos
            </Boton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Resenas() {
  return (
    <section id="resenas" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Opiniones</Eyebrow>
            <Titulo className="mt-4">
              Clientes que <span className="italic">vuelven</span>
            </Titulo>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-display text-6xl">4,9</span>
            <div>
              <span className="flex text-oro">
                {[1, 2, 3, 4, 5].map((n) => (
                  <IconoEstrella key={n} className="h-4 w-4" />
                ))}
              </span>
              <span className="text-xs text-piedra">+1.200 reseñas verificadas</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {RESENAS.map((r, i) => (
            <Reveal key={r.autor} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl border border-linea bg-white/60 p-7 transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(28,25,23,0.35)]">
                <span className="font-display text-6xl leading-none text-oro">“</span>
                <blockquote className="-mt-4 flex-1 text-sm leading-relaxed">{r.texto}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-linea pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-arena font-display text-lg">
                    {r.autor[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{r.autor}</span>
                    <span className="block text-xs text-piedra">
                      {r.ciudad} · compró {r.producto}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Tienda() {
  return (
    <section id="tienda" className="mx-auto max-w-7xl px-4 pb-20 md:px-8 md:pb-28">
      <div className="grid overflow-hidden rounded-[2rem] bg-arena lg:grid-cols-2">
        <Reveal className="relative min-h-80">
          <img
            src={foto('1788953324777-3d98984c0fa0', 1200)}
            alt="Interior de la tienda"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Reveal>
        <div className="p-8 md:p-14">
          <Eyebrow>Visítanos</Eyebrow>
          <Titulo className="mt-4">
            Ven a <span className="italic">probarlo todo</span>
          </Titulo>
          <p className="mt-5 max-w-md text-piedra">
            En nuestra tienda puedes probar cada fragancia con calma, recibir
            asesoría personalizada y retirar tus compras online el mismo día.
          </p>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest">
                <IconoUbicacion className="h-4 w-4 text-oro" /> Dirección
              </dt>
              <dd className="mt-3 text-sm">
                {SITE.tienda.direccion}
                <br />
                <span className="text-piedra">{SITE.tienda.comuna}</span>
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
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-linea bg-white/60 px-6 py-14 text-center md:px-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-oro-claro/30 blur-3xl" />
        <Eyebrow>Club {SITE.nombre}</Eyebrow>
        <p className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
          10% de descuento en tu <span className="italic">primera compra</span>
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm text-piedra">
          Lanzamientos, preventas y regalos exclusivos para miembros. Sin spam,
          lo prometemos.
        </p>
        {enviado ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 font-display text-2xl text-oro"
          >
            ¡Bienvenida/o al club! Revisa tu correo ✦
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

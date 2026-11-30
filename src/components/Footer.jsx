import { motion } from 'framer-motion'
import { useTienda } from '../context/Tienda'
import { CATEGORIAS } from '../data/productos'
import { SITE, whatsappLink } from '../data/site'
import { Logo } from './Header'
import { IconoInstagram, IconoWhatsapp } from './Iconos'

const AÑO = new Date().getFullYear()

export function BotonWhatsapp() {
  return (
    <motion.a
      href={whatsappLink(`Hola ${SITE.nombre}! Quisiera asesoría.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.2, type: 'spring' }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)]"
    >
      <IconoWhatsapp className="h-7 w-7" />
    </motion.a>
  )
}

export default function Footer() {
  const { irACategoria } = useTienda()

  return (
    <footer className="grano border-t border-linea bg-noche text-tinta">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo grande />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-tinta/60">{SITE.eslogan}</p>
            <div className="mt-6 flex gap-2">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-tinta/20 transition-colors hover:border-oro hover:text-oro"
              >
                <IconoInstagram className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-tinta/20 transition-colors hover:border-oro hover:text-oro"
              >
                <IconoWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro">Tienda</p>
            <ul className="mt-5 space-y-3 text-sm text-tinta/70">
              {CATEGORIAS.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => irACategoria(c.id)} className="hover:text-tinta">
                    {c.nombre}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro">Visítanos</p>
            <ul className="mt-5 space-y-3 text-sm text-tinta/70">
              <li>
                {SITE.tienda.direccion}, {SITE.tienda.comuna}
              </li>
              <li>{SITE.tienda.referencia}</li>
              <li>
                <a href={SITE.tienda.mapa} target="_blank" rel="noopener noreferrer" className="text-oro hover:underline">
                  Ver en el mapa
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro">Horario</p>
            <ul className="mt-5 space-y-3 text-sm text-tinta/70">
              {SITE.tienda.horario.map(([dia, hora]) => (
                <li key={dia}>
                  <span className="block">{dia}</span>
                  <span className="text-tinta">{hora}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-script text-[30vw] leading-[0.9] text-rosa/[0.1] lg:text-[18rem]"
        >
          Mair
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-tinta/10 pt-8 text-xs text-tinta/50 md:flex-row">
          <p>
            © {AÑO} {SITE.nombre} · {SITE.rubro}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>Precios y stock por WhatsApp</span>
            <span>·</span>
            <a href={SITE.autor.url} target="_blank" rel="noopener noreferrer" className="hover:text-tinta">
              Propuesta de sitio web por {SITE.autor.nombre}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

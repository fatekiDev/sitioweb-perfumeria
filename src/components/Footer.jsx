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

  const columnas = [
    {
      titulo: 'Ayuda',
      links: ['Envíos y retiros', 'Cambios y devoluciones', 'Medios de pago', 'Preguntas frecuentes'],
    },
    {
      titulo: 'Nosotros',
      links: ['Nuestra historia', 'Trabaja con nosotros', 'Gift cards', 'Ventas corporativas'],
    },
  ]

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
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro-claro">Tienda</p>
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

          {columnas.map((col) => (
            <div key={col.titulo}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-oro-claro">{col.titulo}</p>
              <ul className="mt-5 space-y-3 text-sm text-tinta/70">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#tienda" className="hover:text-tinta">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-script text-[30vw] leading-[0.9] text-oro/[0.08] lg:text-[18rem]"
        >
          {SITE.monograma}
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-tinta/10 pt-8 text-xs text-tinta/50 md:flex-row">
          <p>
            © {AÑO} {SITE.nombre} · {SITE.rubro}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>Webpay · Mercado Pago · Transferencia</span>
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

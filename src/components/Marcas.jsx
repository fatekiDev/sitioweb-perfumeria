import { MARCAS } from '../data/productos'

// Cinta infinita con las marcas que trabaja la tienda
export default function Marcas() {
  const lista = [...MARCAS, ...MARCAS]
  return (
    <section aria-label="Marcas disponibles" className="border-y border-linea bg-white/40 py-6">
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-14 whitespace-nowrap">
          {lista.map((marca, i) => (
            <li
              key={`${marca}-${i}`}
              aria-hidden={i >= MARCAS.length}
              className="flex items-center gap-14 font-display text-2xl text-tinta/70 md:text-3xl"
            >
              {marca}
              <span className="text-base text-oro">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

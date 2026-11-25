import { AnimatePresence, MotionConfig } from 'framer-motion'
import { TiendaProvider, useTienda } from './context/Tienda'
import Header from './components/Header'
import Hero from './components/Hero'
import Marcas from './components/Marcas'
import Categorias from './components/Categorias'
import Destacados from './components/Destacados'
import Quiz from './components/Quiz'
import Catalogo from './components/Catalogo'
import { Beneficios, Newsletter, Regalos, Resenas, Tienda } from './components/Secciones'
import Footer, { BotonWhatsapp } from './components/Footer'
import VistaRapida from './components/VistaRapida'
import Paneles from './components/Paneles'

function Modales() {
  const { vistaRapida } = useTienda()
  return (
    <>
      <AnimatePresence>{vistaRapida && <VistaRapida key="vista" producto={vistaRapida} />}</AnimatePresence>
      <Paneles />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TiendaProvider>
        <Header />
        <main>
          <Hero />
          <Marcas />
          <Categorias />
          <Destacados />
          <Regalos />
          <Quiz />
          <Catalogo />
          <Beneficios />
          <Resenas />
          <Tienda />
          <Newsletter />
        </main>
        <Footer />
        <BotonWhatsapp />
        <Modales />
      </TiendaProvider>
    </MotionConfig>
  )
}

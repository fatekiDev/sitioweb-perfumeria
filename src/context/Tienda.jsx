import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCTOS } from '../data/productos'

const TiendaContext = createContext(null)

// localStorage puede fallar (modo incógnito, cookies bloqueadas): nunca rompemos la app
const leer = (clave, porDefecto) => {
  try {
    const valor = localStorage.getItem(clave)
    return valor ? JSON.parse(valor) : porDefecto
  } catch {
    return porDefecto
  }
}
const guardar = (clave, valor) => {
  try {
    localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    /* sin almacenamiento disponible */
  }
}

export function TiendaProvider({ children }) {
  // Carrito: [{ id, variante, cantidad }]
  const [carrito, setCarrito] = useState(() => leer('tienda:carrito', []))
  const [favoritos, setFavoritos] = useState(() => leer('tienda:favoritos', []))

  // Paneles abiertos
  const [panel, setPanel] = useState(null) // 'carrito' | 'favoritos' | 'busqueda' | 'menu' | null
  const [vistaRapida, setVistaRapida] = useState(null) // producto
  const [categoria, setCategoria] = useState('todos')
  const [aviso, setAviso] = useState(null)

  useEffect(() => guardar('tienda:carrito', carrito), [carrito])
  useEffect(() => guardar('tienda:favoritos', favoritos), [favoritos])

  // Bloquea el scroll del fondo cuando hay un panel o modal abierto
  useEffect(() => {
    const abierto = panel !== null || vistaRapida !== null
    document.body.style.overflow = abierto ? 'hidden' : ''
  }, [panel, vistaRapida])

  // Cierra con Escape
  useEffect(() => {
    const alPresionar = (e) => {
      if (e.key !== 'Escape') return
      setVistaRapida(null)
      setPanel(null)
    }
    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [])

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(null), 2600)
    return () => clearTimeout(t)
  }, [aviso])

  const agregar = useCallback((producto, variante, cantidad = 1) => {
    setCarrito((actual) => {
      const existe = actual.find((i) => i.id === producto.id && i.variante === variante)
      if (existe) {
        return actual.map((i) =>
          i === existe ? { ...i, cantidad: i.cantidad + cantidad } : i,
        )
      }
      return [...actual, { id: producto.id, variante, cantidad }]
    })
    setAviso({ producto, variante, id: Date.now() })
  }, [])

  const cambiarCantidad = useCallback((id, variante, cantidad) => {
    setCarrito((actual) =>
      cantidad <= 0
        ? actual.filter((i) => !(i.id === id && i.variante === variante))
        : actual.map((i) =>
            i.id === id && i.variante === variante ? { ...i, cantidad } : i,
          ),
    )
  }, [])

  const alternarFavorito = useCallback((id) => {
    setFavoritos((actual) =>
      actual.includes(id) ? actual.filter((f) => f !== id) : [...actual, id],
    )
  }, [])

  // Une cada ítem del carrito con los datos del producto
  const items = useMemo(
    () =>
      carrito
        .map((item) => {
          const producto = PRODUCTOS.find((p) => p.id === item.id)
          const variante = producto?.variantes.find((v) => v.label === item.variante)
          if (!producto || !variante) return null
          return { ...item, producto, precio: variante.precio }
        })
        .filter(Boolean),
    [carrito],
  )

  const subtotal = items.reduce((total, i) => total + i.precio * i.cantidad, 0)
  const unidades = items.reduce((total, i) => total + i.cantidad, 0)

  const irACategoria = useCallback((id) => {
    setCategoria(id)
    setPanel(null)
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const valor = {
    items,
    subtotal,
    unidades,
    agregar,
    cambiarCantidad,
    vaciar: () => setCarrito([]),
    favoritos,
    alternarFavorito,
    panel,
    setPanel,
    vistaRapida,
    setVistaRapida,
    categoria,
    setCategoria,
    irACategoria,
    aviso,
  }

  return <TiendaContext.Provider value={valor}>{children}</TiendaContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTienda = () => useContext(TiendaContext)

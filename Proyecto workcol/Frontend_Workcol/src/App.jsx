import { useState } from 'react'
import ProductosPage from './components/ProductosPage'
import UsuariosPage from './components/UsuariosPage'
import './App.css'

export default function App() {
  const [tab, setTab] = useState('productos')

  return (
    <>
      <header className="app-header">
        <h1>Workcol</h1>
        <nav className="tabs">
          <button
            type="button"
            className={tab === 'productos' ? 'active' : ''}
            onClick={() => setTab('productos')}
          >
            Productos
          </button>
          <button
            type="button"
            className={tab === 'usuarios' ? 'active' : ''}
            onClick={() => setTab('usuarios')}
          >
            Usuarios
          </button>
        </nav>
      </header>

      <main>{tab === 'productos' ? <ProductosPage /> : <UsuariosPage />}</main>
    </>
  )
}

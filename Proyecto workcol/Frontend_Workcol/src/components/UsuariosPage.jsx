import { useEffect, useState } from 'react'
import { createUsuario, getUsuarios } from '../api/usuarios'
import UsuarioForm from './UsuarioForm'

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [ordenPor, setOrdenPor] = useState('id')
  const [ordenAscendente, setOrdenAscendente] = useState(true)
  const [busqueda, setBusqueda] = useState('')

  async function cargarUsuarios() {
    setLoading(true)
    setError(null)
    try {
      setUsuarios(await getUsuarios())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  async function handleCrear(data) {
    setSubmitting(true)
    try {
      await createUsuario(data)
      await cargarUsuarios()
    } finally {
      setSubmitting(false)
    }
  }

  function handleOrdenar(campo) {
    if (ordenPor === campo) {
      setOrdenAscendente((prev) => !prev)
    } else {
      setOrdenPor(campo)
      setOrdenAscendente(true)
    }
  }

  const usuariosFiltrados = usuarios.filter((usuario) =>
    usuario.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()),
  )

  const usuariosOrdenados = [...usuariosFiltrados].sort((a, b) => {
    if (ordenPor === 'nombre') {
      return ordenAscendente
        ? a.nombre.localeCompare(b.nombre)
        : b.nombre.localeCompare(a.nombre)
    }
    return ordenAscendente ? a.id - b.id : b.id - a.id
  })

  return (
    <section className="page">
      <h2>Usuarios</h2>

      <UsuarioForm onSubmit={handleCrear} submitting={submitting} />

      <div className="filter">
        <label>
          Buscar por nombre
          <input
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Juan"
          />
        </label>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Cargando usuarios…</p>
      ) : usuarios.length === 0 ? (
        <p className="empty">No hay usuarios registrados.</p>
      ) : usuariosFiltrados.length === 0 ? (
        <p className="empty">No hay usuarios que coincidan con "{busqueda}".</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>
                <button type="button" className="sort-button" onClick={() => handleOrdenar('id')}>
                  ID {ordenPor === 'id' && (ordenAscendente ? '▲' : '▼')}
                </button>
              </th>
              <th>
                <button type="button" className="sort-button" onClick={() => handleOrdenar('nombre')}>
                  Nombre {ordenPor === 'nombre' && (ordenAscendente ? '▲' : '▼')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {usuariosOrdenados.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>{usuario.nombre}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

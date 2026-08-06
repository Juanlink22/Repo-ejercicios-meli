import { useCallback, useEffect, useState } from 'react'
import { createProducto, deleteProducto, getProductosPaginado, updateProducto } from '../api/productos'
import ProductoForm from './ProductoForm'
import ProductoTable from './ProductoTable'
import Pagination from './Pagination'
import ConfirmDialog from './ConfirmDialog'

const PAGE_SIZE = 10

export default function ProductosPage() {
  const [pagina, setPagina] = useState(null)
  const [page, setPage] = useState(0)
  const [categoria, setCategoria] = useState('')
  const [busquedaNombre, setBusquedaNombre] = useState('')
  const [ordenPor, setOrdenPor] = useState(null)
  const [ordenAscendente, setOrdenAscendente] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [aEliminar, setAEliminar] = useState(null)

  const cargarProductos = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getProductosPaginado({ categoria, page, size: PAGE_SIZE })
      setPagina(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [categoria, page])

  useEffect(() => {
    cargarProductos()
  }, [cargarProductos])

  async function handleCrear(data) {
    setSubmitting(true)
    try {
      await createProducto(data)
      setPage(0)
      await cargarProductos()
    } finally {
      setSubmitting(false)
    }
  }

  async function handleActualizar(data) {
    setSubmitting(true)
    try {
      await updateProducto(editing.id, data)
      setEditing(null)
      await cargarProductos()
    } finally {
      setSubmitting(false)
    }
  }

  async function handleEliminar() {
    try {
      await deleteProducto(aEliminar.id)
      setAEliminar(null)
      await cargarProductos()
    } catch (err) {
      setAEliminar(null)
      setError(err.message)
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

  const productosDeLaPagina = pagina?.content ?? []

  const productosFiltrados = productosDeLaPagina.filter((producto) =>
    producto.nombre.toLowerCase().includes(busquedaNombre.trim().toLowerCase()),
  )

  const productosMostrados = [...productosFiltrados].sort((a, b) => {
    if (!ordenPor) return 0
    if (ordenPor === 'precio') {
      return ordenAscendente ? a.precio - b.precio : b.precio - a.precio
    }
    return ordenAscendente
      ? a[ordenPor].localeCompare(b[ordenPor])
      : b[ordenPor].localeCompare(a[ordenPor])
  })

  return (
    <section className="page">
      <h2>Productos</h2>

      <ProductoForm
        key={editing?.id ?? 'nuevo'}
        initialValues={editing}
        onSubmit={editing ? handleActualizar : handleCrear}
        onCancel={() => setEditing(null)}
        submitting={submitting}
      />

      <div className="filter">
        <label>
          Filtrar por categoría
          <input
            value={categoria}
            onChange={(event) => {
              setPage(0)
              setCategoria(event.target.value)
            }}
            placeholder="Tecnologia"
          />
        </label>
      </div>

      <div className="filter">
        <label>
          Buscar por nombre (en esta página)
          <input
            value={busquedaNombre}
            onChange={(event) => setBusquedaNombre(event.target.value)}
            placeholder="Mouse"
          />
        </label>
        <p className="hint">
          La búsqueda y el orden por columnas aplican solo a los productos ya cargados en esta página; cambia de
          página para revisar el resto.
        </p>
      </div>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Cargando productos…</p>
      ) : (
        <>
          <ProductoTable
            productos={productosMostrados}
            ordenPor={ordenPor}
            ordenAscendente={ordenAscendente}
            onSort={handleOrdenar}
            onEdit={setEditing}
            onDelete={setAEliminar}
          />
          <Pagination page={page} totalPages={pagina?.totalPages ?? 0} onChange={setPage} />
        </>
      )}

      {aEliminar && (
        <ConfirmDialog
          title="Eliminar producto"
          message={`¿Eliminar el producto "${aEliminar.nombre}"? Esta acción no se puede deshacer.`}
          onConfirm={handleEliminar}
          onCancel={() => setAEliminar(null)}
        />
      )}
    </section>
  )
}

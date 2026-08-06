const currency = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })

function SortHeader({ label, campo, ordenPor, ordenAscendente, onSort }) {
  return (
    <th>
      <button type="button" className="sort-button" onClick={() => onSort(campo)}>
        {label} {ordenPor === campo && (ordenAscendente ? '▲' : '▼')}
      </button>
    </th>
  )
}

export default function ProductoTable({ productos, ordenPor, ordenAscendente, onSort, onEdit, onDelete }) {
  if (productos.length === 0) {
    return <p className="empty">No hay productos para mostrar.</p>
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <SortHeader label="Nombre" campo="nombre" ordenPor={ordenPor} ordenAscendente={ordenAscendente} onSort={onSort} />
          <SortHeader
            label="Categoría"
            campo="categoria"
            ordenPor={ordenPor}
            ordenAscendente={ordenAscendente}
            onSort={onSort}
          />
          <SortHeader label="Precio" campo="precio" ordenPor={ordenPor} ordenAscendente={ordenAscendente} onSort={onSort} />
          <th></th>
        </tr>
      </thead>
      <tbody>
        {productos.map((producto) => (
          <tr key={producto.id}>
            <td>{producto.nombre}</td>
            <td>{producto.categoria}</td>
            <td>{currency.format(producto.precio)}</td>
            <td className="row-actions">
              <button type="button" onClick={() => onEdit(producto)}>
                Editar
              </button>
              <button type="button" className="danger" onClick={() => onDelete(producto)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

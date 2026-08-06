import { useState } from 'react'

const emptyForm = { nombre: '', categoria: '', precio: '' }

export default function ProductoForm({ initialValues, onSubmit, onCancel, submitting }) {
  const [values, setValues] = useState(initialValues ?? emptyForm)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)

  const isEditing = Boolean(initialValues)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFieldErrors({})
    setFormError(null)
    try {
      await onSubmit({
        nombre: values.nombre.trim(),
        categoria: values.categoria.trim(),
        precio: Number(values.precio),
      })
      if (!isEditing) setValues(emptyForm)
    } catch (error) {
      if (error.errores && Object.keys(error.errores).length > 0) {
        setFieldErrors(error.errores)
      } else {
        setFormError(error.message)
      }
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h3>{isEditing ? 'Editar producto' : 'Nuevo producto'}</h3>

      {formError && <p className="form-error">{formError}</p>}

      <label>
        Nombre
        <input name="nombre" value={values.nombre} onChange={handleChange} maxLength={100} />
        {fieldErrors.nombre && <span className="field-error">{fieldErrors.nombre}</span>}
      </label>

      <label>
        Categoría
        <input name="categoria" value={values.categoria} onChange={handleChange} maxLength={100} />
        {fieldErrors.categoria && <span className="field-error">{fieldErrors.categoria}</span>}
      </label>

      <label>
        Precio
        <input name="precio" type="number" step="0.01" value={values.precio} onChange={handleChange} />
        {fieldErrors.precio && <span className="field-error">{fieldErrors.precio}</span>}
      </label>

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {isEditing ? 'Guardar cambios' : 'Crear producto'}
        </button>
        {isEditing && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

import { useState } from 'react'

export default function UsuarioForm({ onSubmit, submitting }) {
  const [nombre, setNombre] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setFieldErrors({})
    setFormError(null)
    try {
      await onSubmit({ nombre: nombre.trim() })
      setNombre('')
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
      <h3>Nuevo usuario</h3>

      {formError && <p className="form-error">{formError}</p>}

      <label>
        Nombre
        <input value={nombre} onChange={(event) => setNombre(event.target.value)} maxLength={100} />
        {fieldErrors.nombre && <span className="field-error">{fieldErrors.nombre}</span>}
      </label>
      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          Crear usuario
        </button>
      </div>
    </form>
  )
}

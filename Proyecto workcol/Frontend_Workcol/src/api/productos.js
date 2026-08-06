import { http } from './http'

export const getProductos = () => http.get('/productos')

export function getProductosPaginado({ categoria, page = 0, size = 10 } = {}) {
  const params = new URLSearchParams({ page, size })
  if (categoria) params.set('categoria', categoria)
  return http.get(`/productos/pagina?${params}`)
}

export const getProducto = (id) => http.get(`/productos/${id}`)

export const createProducto = (data) => http.post('/productos', data)

export const updateProducto = (id, data) => http.put(`/productos/${id}`, data)

export const deleteProducto = (id) => http.delete(`/productos/${id}`)

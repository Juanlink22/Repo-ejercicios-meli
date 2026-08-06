import { http } from './http'

export const getUsuarios = () => http.get('/usuarios')

export const getUsuario = (id) => http.get(`/usuarios/${id}`)

export const createUsuario = (data) => http.post('/usuarios', data)

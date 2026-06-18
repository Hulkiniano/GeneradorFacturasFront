const BASE = 'http://localhost:3001/api'

import { getToken, setToken, clearToken } from './tokenStore.js'

// Callback que main.jsx registra para forzar el logout en cualquier 401
let _onUnauthorized = null
export function setUnauthorizedHandler(fn) { _onUnauthorized = fn }

// Wrapper central: añade Authorization y detecta 401
async function apiFetch(url, options = {}) {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const res = await fetch(url, { ...options, headers })

  if (res.status === 401) {
    clearToken()
    _onUnauthorized?.()
    throw new Error('Sesión expirada. Por favor, vuelve a iniciar sesión.')
  }

  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Error desconocido')
  return data
}

export async function loginUsuario(dni, password) {
  // Login NO pasa por apiFetch porque aún no hay token
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dni, password }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Error desconocido')
  // Guardamos el token en memoria
  setToken(data.token)
  return data
}

export async function buscarProducto(id) {
  return apiFetch(`${BASE}/productos/${id}`)
}

export async function finalizarFactura(lineas, descuento) {
  return apiFetch(`${BASE}/facturas/finalizar`, {
    method: 'POST',
    body: JSON.stringify({ lineas, descuento }),
  })
}
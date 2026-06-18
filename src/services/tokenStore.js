// Módulo singleton: el token existe solo en memoria RAM.
// Al recargar la página se pierde y el usuario debe volver a hacer login.
let _token = null

export function setToken(t)  { _token = t }
export function getToken()   { return _token }
export function clearToken() { _token = null }
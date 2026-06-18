import 'bootstrap/dist/css/bootstrap.min.css'
import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './Login.jsx'
import { setUnauthorizedHandler, clearToken } from './services/api.js'

function Root() {
  const [usuario, setUsuario] = useState(null)

  function handleLogout() {
    clearToken()
    setUsuario(null)
  }

  // Registramos el handler UNA sola vez: si cualquier petición devuelve 401
  // se llama a handleLogout y el usuario vuelve al login automáticamente.
  useEffect(() => {
    setUnauthorizedHandler(handleLogout)
  }, [])

  if (!usuario) {
    return <Login onLogin={setUsuario} />
  }

  return <App usuario={usuario} onLogout={handleLogout} />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
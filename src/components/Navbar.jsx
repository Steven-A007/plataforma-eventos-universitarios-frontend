import { NavLink } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { usuario, logout } = useAuth()

  return (
    <header>
      <NavLink to="/eventos">Eventos Universitarios</NavLink>

      <nav aria-label="Navegación principal">
        <NavLink to="/eventos">Eventos</NavLink>

        {usuario ? (
          <>
            <NavLink to="/perfil">Hola, {usuario.nombre}</NavLink>
            {usuario.rol === 'organizador' && (
              <NavLink to="/organizador">Panel</NavLink>
            )}
            <button type="button" className="nav-logout" onClick={logout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Iniciar sesión</NavLink>
            <NavLink to="/registro">Registrarse</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Navbar

import { NavLink } from 'react-router'

function Navbar() {
  return (
    <header>
      <NavLink to="/eventos">Eventos Universitarios</NavLink>

      <nav aria-label="Navegación principal">
        <NavLink to="/eventos">Eventos</NavLink>
        <NavLink to="/login">Iniciar sesión</NavLink>
        <NavLink to="/registro">Registrarse</NavLink>
      </nav>
    </header>
  )
}

export default Navbar

import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext'
import Icono from './Icono'

function Navbar() {
  const { usuario, logout } = useAuth()
  const location = useLocation()
  const [menuAbiertoEn, setMenuAbiertoEn] = useState(null)
  const menuAbierto = menuAbiertoEn === location.pathname
  const menuRef = useRef(null)
  const botonRef = useRef(null)

  useEffect(() => {
    if (!menuAbierto) return

    function alTocarFuera(evento) {
      if (!menuRef.current?.contains(evento.target)) {
        setMenuAbiertoEn(null)
      }
    }

    function alPresionarTecla(evento) {
      if (evento.key === 'Escape') {
        setMenuAbiertoEn(null)
        botonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', alTocarFuera)
    document.addEventListener('keydown', alPresionarTecla)

    return () => {
      document.removeEventListener('pointerdown', alTocarFuera)
      document.removeEventListener('keydown', alPresionarTecla)
    }
  }, [menuAbierto])

  function cerrarSesion() {
    setMenuAbiertoEn(null)
    logout()
  }

  return (
    <header>
      <NavLink to="/eventos">Eventos Universitarios</NavLink>

      <nav aria-label="Navegación principal">
        <NavLink to="/eventos">Eventos</NavLink>

        {usuario ? (
          <>
            {usuario.rol === 'organizador' && (
              <NavLink to="/organizador">Panel</NavLink>
            )}
            {usuario.rol === 'estudiante' && (
              <NavLink to="/mis-inscripciones">Mis inscripciones</NavLink>
            )}
            <div className="nav-usuario" ref={menuRef}>
              <button
                type="button"
                className="nav-usuario-btn"
                ref={botonRef}
                aria-expanded={menuAbierto}
                aria-controls="menu-usuario"
                onClick={() =>
                  setMenuAbiertoEn(menuAbierto ? null : location.pathname)
                }
              >
                <Icono nombre="profile" className="nav-avatar" />
                <span>{usuario.nombre}</span>
                <span className="nav-chevron" aria-hidden="true">
                  ▾
                </span>
              </button>

              {menuAbierto && (
                <div className="nav-menu" id="menu-usuario">
                  <div className="nav-menu-info">
                    <p className="nav-menu-nombre">{usuario.nombre}</p>
                    {usuario.correo && (
                      <p className="nav-menu-correo">{usuario.correo}</p>
                    )}
                    {usuario.carrera && <p className="nav-menu-correo">{usuario.carrera}</p>}
                    <p className="nav-menu-rol">
                      {usuario.rol === 'organizador'
                        ? 'Organizador'
                        : 'Estudiante'}
                    </p>
                  </div>
                  <NavLink to="/perfil" onClick={() => setMenuAbiertoEn(null)}>Mi perfil</NavLink>
                  <button
                    type="button"
                    className="nav-menu-salir"
                    onClick={cerrarSesion}
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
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

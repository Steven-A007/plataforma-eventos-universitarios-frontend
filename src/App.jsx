import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import Eventos from './pages/Eventos.jsx'
import EventoDetalle from './pages/EventoDetalle.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Perfil from './pages/Perfil.jsx'
import Organizador from './pages/Organizador.jsx'
import AccesoDenegado from './pages/AccesoDenegado.jsx'
import Demo from './pages/Demo.jsx'

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  )
}

function NoEncontrada() {
  return (
    <section>
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
    </section>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/eventos" replace />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/eventos/:id" element={<EventoDetalle />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/acceso-denegado" element={<AccesoDenegado />} />
            <Route path="/demo" element={<Demo />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/perfil" element={<Perfil />} />
            </Route>

            <Route element={<ProtectedRoute roles={['organizador']} />}>
              <Route path="/organizador" element={<Organizador />} />
            </Route>

            <Route path="*" element={<NoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import VigilanteSesion from './components/VigilanteSesion.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import Eventos from './pages/Eventos.jsx'
import EventoDetalle from './pages/EventoDetalle.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Organizador from './pages/Organizador.jsx'
import EventoForm from './pages/EventoForm.jsx'
import AccesoDenegado from './pages/AccesoDenegado.jsx'
import MisInscripciones from './pages/MisInscripciones.jsx'
import InscritosEvento from './pages/InscritosEvento.jsx'

import Perfil from "./pages/Perfil.jsx";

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
        <VigilanteSesion />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/eventos" replace />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/perfil" element={<Perfil />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/eventos/:id" element={<EventoDetalle />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/acceso-denegado" element={<AccesoDenegado />} />

            <Route element={<ProtectedRoute roles={['estudiante']} />}>
              <Route path="/mis-inscripciones" element={<MisInscripciones />} />
            </Route>

            <Route element={<ProtectedRoute roles={['organizador']} />}>
              <Route path="/organizador" element={<Organizador />} />
              <Route path="/organizador/eventos/nuevo" element={<EventoForm />} />
              <Route path="/organizador/eventos/:id/editar" element={<EventoForm />} />
              <Route path="/organizador/eventos/:id/inscritos" element={<InscritosEvento />} />
            </Route>

            <Route path="*" element={<NoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

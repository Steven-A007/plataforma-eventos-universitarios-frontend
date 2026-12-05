import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import Navbar from './components/Navbar.jsx'
import Eventos from './pages/Eventos.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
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
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/eventos" replace />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

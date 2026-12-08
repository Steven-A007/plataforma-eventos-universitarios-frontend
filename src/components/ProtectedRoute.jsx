import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ roles }) {
    const { usuario } = useAuth();
    const location = useLocation();

    if (!usuario) {
        return <Navigate to="/login" state={{ from: location, mensaje: "Inicia sesión para acceder a los eventos universitarios." }} replace />;
    }

    if (roles && !roles.includes(usuario.rol)) {
        return <Navigate to="/acceso-denegado" replace />;
    }

    return <Outlet />;
}

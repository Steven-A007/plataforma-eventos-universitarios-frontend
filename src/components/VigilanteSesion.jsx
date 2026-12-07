import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { EVENTO_SESION_VENCIDA } from "../api/api";
import { useAuth } from "../context/AuthContext";

export const MENSAJE_SESION_VENCIDA = "Tu sesión venció, inicia sesión de nuevo.";

// No dibuja nada: cuando la API avisa que la sesión venció, cierra la sesión y lleva al login.
export default function VigilanteSesion() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        function alVencer() {
            logout();
            navigate("/login", {
                replace: true,
                state: { from: location, mensaje: MENSAJE_SESION_VENCIDA },
            });
        }

        window.addEventListener(EVENTO_SESION_VENCIDA, alVencer);
        return () => window.removeEventListener(EVENTO_SESION_VENCIDA, alVencer);
    }, [logout, navigate, location]);

    return null;
}

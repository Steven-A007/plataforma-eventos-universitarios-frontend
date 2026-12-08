import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { loginApi, registroApi } from "../services/authService";

const CLAVE_TOKEN = "auth:token";
const CLAVE_USUARIO = "auth:usuario";

function leerSesion() {
    try {
        const token = localStorage.getItem(CLAVE_TOKEN);
        const usuario = JSON.parse(localStorage.getItem(CLAVE_USUARIO) ?? "null");
        return token && usuario && ["estudiante", "organizador"].includes(usuario.rol)
            ? { token, usuario } : { token: null, usuario: null };
    } catch {
        return { token: null, usuario: null };
    }
}

export default function AuthProvider({ children }) {
    const [sesion, setSesion] = useState(leerSesion);

    function guardarSesion(nuevaSesion) {
        setSesion(nuevaSesion);

        if (nuevaSesion.token) {
            localStorage.setItem(CLAVE_TOKEN, nuevaSesion.token);
            localStorage.setItem(CLAVE_USUARIO, JSON.stringify(nuevaSesion.usuario));
        } else {
            localStorage.removeItem(CLAVE_TOKEN);
            localStorage.removeItem(CLAVE_USUARIO);
        }
    }

    async function login(credenciales) {
        const { token, usuario } = await loginApi(credenciales);
        guardarSesion({ token, usuario });
        return usuario;
    }

    async function registro(datos) {
        const { token, usuario } = await registroApi(datos);
        guardarSesion({ token, usuario });
        return usuario;
    }

    function logout() {
        guardarSesion({ token: null, usuario: null });
    }

    const valor = {
        token: sesion.token,
        usuario: sesion.usuario,
        autenticado: Boolean(sesion.token && sesion.usuario),
        login,
        registro,
        logout,
        actualizarUsuario: usuario => guardarSesion({ token: sesion.token, usuario }),
    };

    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

import { api } from "../api/api.js";

export function rutaPorRol(rol) {
    return rol === "organizador" ? "/organizador" : "/eventos";
}

export async function loginApi({ email, password }) {
    return api.post(
        "/auth/login",
        {
            correo: email.trim(),
            contrasena: password,
        },
        { conToken: false },
    );
}

export async function registroApi({ nombre, email, password, carrera }) {
    return api.post(
        "/auth/register",
        {
            nombre: nombre.trim(),
            carrera: carrera.trim(),
            correo: email.trim(),
            contrasena: password,
        },
        { conToken: false },
    );
}

export const obtenerPerfil = () => api.get("/auth/perfil");
export const editarPerfil = datos => api.put("/auth/perfil", datos);
export const cambiarClave = datos => api.patch("/auth/contrasena", datos);

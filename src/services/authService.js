import { api } from "../api/api";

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

export async function registroApi({ nombre, email, password }) {
    return api.post(
        "/auth/register",
        {
            nombre: nombre.trim(),
            correo: email.trim(),
            contrasena: password,
        },
        { conToken: false },
    );
}

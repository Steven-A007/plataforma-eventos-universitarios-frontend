const API_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:3000/api").replace(/\/+$/, "");
const TIMEOUT_MS = 8000;
const CLAVE_TOKEN = "auth:token";

/**
 * Ejecuta una petición HTTP contra la API aplicando URL base, timeout, token JWT y manejo uniforme de errores.
 */
export async function apiRequest(
    ruta,
    { method = "GET", body, headers = {}, conToken = true } = {},
) {
    const controlador = new AbortController();
    const temporizador = setTimeout(() => controlador.abort(), TIMEOUT_MS);
    const token = conToken ? localStorage.getItem(CLAVE_TOKEN) : null;

    const cabeceras = {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
    };

    let respuesta;

    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method,
            headers: cabeceras,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: controlador.signal,
        });
    } catch (fallo) {
        if (fallo?.name === "AbortError") {
            throw new Error("El servidor tardó demasiado en responder. Intenta nuevamente.", {
                cause: fallo,
            });
        }
        throw new Error("No se pudo conectar con el servidor. Intenta nuevamente.", {
            cause: fallo,
        });
    } finally {
        clearTimeout(temporizador);
    }

    let datos;
    try {
        datos = await respuesta.json();
    } catch {
        datos = null;
    }

    if (!respuesta.ok) {
        throw new Error(datos?.error || "Ocurrió un error en el servidor");
    }

    return datos;
}

export const api = {
    get: (ruta, opciones) => apiRequest(ruta, { ...opciones, method: "GET" }),
    post: (ruta, body, opciones) => apiRequest(ruta, { ...opciones, method: "POST", body }),
    put: (ruta, body, opciones) => apiRequest(ruta, { ...opciones, method: "PUT", body }),
    patch: (ruta, body, opciones) => apiRequest(ruta, { ...opciones, method: "PATCH", body }),
    delete: (ruta, opciones) => apiRequest(ruta, { ...opciones, method: "DELETE" }),
};

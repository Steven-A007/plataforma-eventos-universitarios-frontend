const API_URL = (import.meta.env?.VITE_API_URL ?? "http://localhost:3000/api").replace(/\/+$/, "");
const TIMEOUT_MS = 8000;
const CLAVE_TOKEN = "auth:token";

// Evento que se dispara cuando la API responde 401 a una petición con token (sesión vencida o inválida).
export const EVENTO_SESION_VENCIDA = "auth:sesion-vencida";

// Mensajes de respaldo por si la API responde sin el campo `error`.
const MENSAJES_POR_ESTADO = {
    401: "Tu sesión venció, inicia sesión de nuevo",
    403: "No tienes permiso para realizar esta acción",
    404: "No se encontró lo que buscas",
    409: "La acción no se pudo completar porque hay un conflicto con el estado actual",
};

/**
 * Error de la API. Además del mensaje para mostrar, guarda el código HTTP (`estado`)
 * para que las pantallas puedan reaccionar distinto a un 403, un 404 o un 409.
 */
export class ApiError extends Error {
    constructor(mensaje, estado) {
        super(mensaje);
        this.name = "ApiError";
        this.estado = estado;
    }
}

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
        // 401 con token enviado = sesión vencida. En el login (sin token) el 401 es "credenciales incorrectas".
        if (respuesta.status === 401 && token) {
            window.dispatchEvent(new Event(EVENTO_SESION_VENCIDA));
        }

        throw new ApiError(
            datos?.error ||
                MENSAJES_POR_ESTADO[respuesta.status] ||
                "Ocurrió un error en el servidor. Intenta nuevamente.",
            respuesta.status,
        );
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

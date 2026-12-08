import { api } from "../api/api.js";

export async function listarEventos() {
    const { eventos } = await api.get("/eventos");
    return eventos;
}

export async function obtenerEventoPorId(id) {
    const { evento } = await api.get(`/eventos/${id}`);
    return evento;
}

// Todos los roles trabajan sobre los mismos eventos de PostgreSQL.
export async function listarEventosDelOrganizador(idOrganizador) {
    const eventos = await listarEventos();
    return eventos.filter((evento) => evento.id_organizador === Number(idOrganizador));
}

function normalizar(datos) {
    return {
        titulo: datos.titulo.trim(), descripcion: datos.descripcion.trim(),
        fecha: datos.fecha, lugar: datos.lugar.trim(), cupo: Number(datos.cupo),
        ...(datos.hora !== undefined ? { hora: datos.hora } : {}),
        ...(datos.categoria !== undefined ? { categoria: datos.categoria } : {}),
        ...(datos.imagen_url !== undefined ? { imagen_url: datos.imagen_url } : {}),
    };
}

export async function crearEvento(datos) {
    const { evento } = await api.post("/eventos", normalizar(datos));
    return evento;
}

export async function actualizarEvento(id, datos) {
    const { evento } = await api.put(`/eventos/${id}`, normalizar(datos));
    return evento;
}

export function eliminarEvento(id) {
    return api.delete(`/eventos/${id}`);
}

export function inscribirse(idEvento) {
    return api.post(`/eventos/${idEvento}/inscribirse`);
}

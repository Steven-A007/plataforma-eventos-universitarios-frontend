import { api } from "../api/api";

export async function listarEventos() {
    const { eventos } = await api.get("/eventos");
    return eventos;
}

export async function obtenerEventoPorId(id) {
    const { evento } = await api.get(`/eventos/${id}`);
    return evento;
}

export function inscribirse(idEvento) {
    // La API responde { inscripcion, cupos_disponibles }
    return api.post(`/eventos/${idEvento}/inscribirse`);
}

import { api } from "../api/api";

// GET /mis-inscripciones (estudiante) -> { inscripciones: [{ id, id_evento, asistio, evento }] }
export async function listarMisInscripciones() {
    const { inscripciones } = await api.get("/mis-inscripciones");
    return inscripciones;
}

// DELETE /eventos/:id/inscripcion (estudiante) -> { mensaje, cupos_disponibles }
export function cancelarInscripcion(idEvento) {
    return api.delete(`/eventos/${idEvento}/inscripcion`);
}

// GET /eventos/:id/inscritos (organizador dueño) -> { cupo, total_inscritos, inscritos }
// El `id` de cada inscrito es el id de la INSCRIPCIÓN, no el del usuario.
export function listarInscritos(idEvento) {
    return api.get(`/eventos/${idEvento}/inscritos`);
}

// PATCH /inscripciones/:id/asistencia (organizador dueño) -> { inscripcion: { id, id_evento, asistio } }
export async function marcarAsistencia(idInscripcion, asistio) {
    const { inscripcion } = await api.patch(`/inscripciones/${idInscripcion}/asistencia`, {
        asistio,
    });
    return inscripcion;
}

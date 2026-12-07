import { inscripcionesIniciales, inscritosIniciales } from "../mocks/inscripciones";
import { obtenerEvento } from "./eventService";

const ESPERA_MS = 300;
const SIN_PERMISO = "No tienes permiso para realizar esta acción";

// Los cambios viven en memoria hasta que se conecte la API (CL21).
// Cuando llegue CL21, solo se reemplaza el cuerpo de estas funciones por llamadas a `api`
// (GET /mis-inscripciones, DELETE /eventos/:id/inscripcion, GET /eventos/:id/inscritos,
// PATCH /inscripciones/:id/asistencia). Las firmas y lo que devuelven no cambian.
let inscripciones = structuredClone(inscripcionesIniciales);
let inscritosPorEvento = structuredClone(inscritosIniciales);

const esperar = () => new Promise((resolve) => setTimeout(resolve, ESPERA_MS));

function validarOrganizador(usuario) {
    if (!usuario || usuario.rol !== "organizador") {
        throw new Error(SIN_PERMISO);
    }
}

// Devuelve el evento solo si el usuario es su organizador dueño.
async function obtenerEventoDelOrganizador(idEvento, usuario) {
    validarOrganizador(usuario);
    const evento = await obtenerEvento(idEvento);
    if (evento.id_organizador !== usuario.id) {
        throw new Error(SIN_PERMISO);
    }
    return evento;
}

export async function listarMisInscripciones() {
    await esperar();
    return structuredClone(inscripciones);
}

export async function cancelarInscripcion(idEvento) {
    await esperar();

    const inscripcion = inscripciones.find((i) => i.id_evento === Number(idEvento));
    if (!inscripcion) {
        throw new Error("No estás inscrito en este evento");
    }

    inscripciones = inscripciones.filter((i) => i.id !== inscripcion.id);
    const lista = inscritosPorEvento[inscripcion.id_evento] ?? [];
    inscritosPorEvento[inscripcion.id_evento] = lista.filter((i) => i.id !== inscripcion.id);

    return { mensaje: "Inscripción cancelada" };
}

export async function listarInscritos(idEvento, usuario) {
    const evento = await obtenerEventoDelOrganizador(idEvento, usuario);
    const inscritos = structuredClone(inscritosPorEvento[evento.id] ?? []);

    return { cupo: evento.cupo, total_inscritos: inscritos.length, inscritos };
}

export async function marcarAsistencia(idInscripcion, asistio, usuario) {
    validarOrganizador(usuario);
    await esperar();

    if (typeof asistio !== "boolean") {
        throw new Error("La asistencia debe ser verdadera o falsa");
    }

    const idEvento = Object.keys(inscritosPorEvento).find((id) =>
        inscritosPorEvento[id].some((i) => i.id === idInscripcion),
    );
    if (!idEvento) {
        throw new Error("Inscripción no encontrada");
    }

    await obtenerEventoDelOrganizador(idEvento, usuario);

    const inscrito = inscritosPorEvento[idEvento].find((i) => i.id === idInscripcion);
    inscrito.asistio = asistio;

    const propia = inscripciones.find((i) => i.id === idInscripcion);
    if (propia) propia.asistio = asistio;

    return { id: idInscripcion, id_evento: Number(idEvento), asistio };
}

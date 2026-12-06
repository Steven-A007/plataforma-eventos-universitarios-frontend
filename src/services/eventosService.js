import { events } from "../mocks/Events";

const ESPERA_MS = 300;

// Copia en memoria de los eventos falsos y de las inscripciones hechas.
// Se reemplaza por llamadas a la API en CL19 (GET /eventos, GET /eventos/:id, POST /eventos/:id/inscribirse).
const eventos = events.map((evento) => ({ ...evento }));
const inscripciones = new Set();

function esperar() {
    return new Promise((resolve) => setTimeout(resolve, ESPERA_MS));
}

function buscarEvento(id) {
    return eventos.find((evento) => evento.id === Number(id));
}

export async function listarEventosFake() {
    await esperar();

    return eventos
        .map((evento) => ({ ...evento }))
        .sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export async function obtenerEventoFake(id) {
    await esperar();

    const evento = buscarEvento(id);

    if (!evento) {
        throw new Error("Evento no encontrado");
    }

    return { ...evento };
}

export async function inscribirseFake(idEvento, idUsuario) {
    await esperar();

    const evento = buscarEvento(idEvento);

    if (!evento) {
        throw new Error("Evento no encontrado");
    }

    const clave = `${idUsuario}-${evento.id}`;

    if (inscripciones.has(clave)) {
        throw new Error("Ya estás inscrito en este evento");
    }

    if (evento.cupos_disponibles === 0) {
        throw new Error("El evento ya no tiene cupos disponibles");
    }

    inscripciones.add(clave);
    evento.cupos_disponibles -= 1;

    return { cupos_disponibles: evento.cupos_disponibles };
}

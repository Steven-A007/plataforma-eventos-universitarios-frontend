import { events } from "../mocks/Events";
import { hayErrores, validarEvento } from "../utils/validacionesEvento";

const ESPERA_MS = 300;

// Los cambios viven en memoria hasta que se conecte la API (CL19).
let eventos = events.map((evento) => ({ ...evento }));

const esperar = () => new Promise((resolve) => setTimeout(resolve, ESPERA_MS));
const clonar = (evento) => ({ ...evento });
const buscarEvento = (id) => eventos.find((evento) => evento.id === Number(id));

function normalizar(datos) {
    return {
        titulo: datos.titulo.trim(),
        descripcion: datos.descripcion.trim(),
        fecha: datos.fecha,
        lugar: datos.lugar.trim(),
        cupo: Number(datos.cupo),
    };
}

function validarOrganizador(usuario) {
    if (!usuario || usuario.rol !== "organizador") {
        throw new Error("No tienes permiso para realizar esta acción");
    }
}

function validarCampos(datos, opciones) {
    const errores = validarEvento(datos, opciones);
    if (hayErrores(errores)) {
        throw new Error(Object.values(errores)[0]);
    }
}

export async function listarEventosDelOrganizador(idOrganizador) {
    await esperar();
    return eventos
        .filter((evento) => evento.id_organizador === idOrganizador)
        .sort((a, b) => a.fecha.localeCompare(b.fecha))
        .map(clonar);
}

export async function obtenerEvento(id) {
    await esperar();

    const evento = buscarEvento(id);
    if (!evento) {
        throw new Error("Evento no encontrado");
    }

    return clonar(evento);
}

export async function crearEvento(datos, usuario) {
    await esperar();
    validarOrganizador(usuario);
    validarCampos(datos);

    const nuevoEvento = {
        id: Math.max(0, ...eventos.map((evento) => evento.id)) + 1,
        ...normalizar(datos),
        cupos_disponibles: Number(datos.cupo),
        id_organizador: usuario.id,
    };

    eventos.push(nuevoEvento);
    return clonar(nuevoEvento);
}

export async function actualizarEvento(id, datos, usuario) {
    await esperar();
    validarOrganizador(usuario);

    const evento = buscarEvento(id);
    if (!evento) {
        throw new Error("Evento no encontrado");
    }

    if (evento.id_organizador !== usuario.id) {
        throw new Error("No tienes permiso para realizar esta acción");
    }

    const inscritos = evento.cupo - evento.cupos_disponibles;
    validarCampos(datos, { inscritos });

    Object.assign(evento, normalizar(datos), {
        cupos_disponibles: Number(datos.cupo) - inscritos,
    });

    return clonar(evento);
}

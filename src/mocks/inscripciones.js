import { events } from "./Events";

// Datos falsos con la misma forma que devolverá la API (ver docs/acuerdos-api.md).
// Se reemplazan por llamadas reales en CL21.

const resumenEvento = (id) => {
    const { titulo, fecha, lugar } = events.find((evento) => evento.id === id);
    return { id, titulo, fecha, lugar };
};

// GET /mis-inscripciones
export const inscripcionesIniciales = [
    { id: 1, id_evento: 1, asistio: false, evento: resumenEvento(1) },
    { id: 2, id_evento: 2, asistio: false, evento: resumenEvento(2) },
    { id: 3, id_evento: 3, asistio: true, evento: resumenEvento(3) },
];

// GET /eventos/:id/inscritos  (el id de cada inscrito es el id de la INSCRIPCIÓN)
export const inscritosIniciales = {
    1: [
        { id: 1, nombre: "Ana Mamani", correo: "ana@correo.com", carrera: "Sistemas", asistio: false },
        { id: 4, nombre: "Carlos Quispe", correo: "carlos@correo.com", carrera: "Derecho", asistio: true },
        { id: 5, nombre: "Lucía Flores", correo: "lucia@correo.com", carrera: "Medicina", asistio: false },
    ],
    2: [
        { id: 2, nombre: "Ana Mamani", correo: "ana@correo.com", carrera: "Sistemas", asistio: false },
        { id: 6, nombre: "Luis Gustavo", correo: "luis@correo.com", carrera: "Contaduría", asistio: false },
    ],
    3: [
        { id: 3, nombre: "Ana Mamani", correo: "ana@correo.com", carrera: "Sistemas", asistio: true },
    ],
};

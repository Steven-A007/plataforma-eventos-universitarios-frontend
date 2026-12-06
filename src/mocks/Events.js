// Datos falsos con la misma forma que devolverá la API (ver docs/acuerdos-api.md, modelo Evento).
export const events = [
{
    id: 1,
    titulo: "Feria de Ciencias",
    descripcion: "Exposición de proyectos de todas las carreras.",
    fecha: "2026-12-15",
    lugar: "Auditorio Central",
    cupo: 30,
    cupos_disponibles: 12,
    id_organizador: 2,
},
{
    id: 2,
    titulo: "Taller de Programación",
    descripcion: "Introducción a React para principiantes.",
    fecha: "2026-12-18",
    lugar: "Laboratorio 3",
    cupo: 25,
    cupos_disponibles: 25,
    id_organizador: 2,
},
{
    id: 3,
    titulo: "Torneo Deportivo",
    descripcion: "Campeonato interfacultades de fútbol y básquet.",
    fecha: "2026-12-20",
    lugar: "Coliseo Universitario",
    cupo: 40,
    cupos_disponibles: 0,
    id_organizador: 2,
},
];

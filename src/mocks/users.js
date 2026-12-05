import { inscritos } from "./inscritos";

export const usuarios = [
    ...inscritos.map((inscrito) => ({
        ...inscrito,
        password: "123456",
        rol: "estudiante",
    })),
    {
        id: 5,
        nombre: "Organizador Demo",
        correo: "organizador@correo.com",
        carrera: "Administración",
        password: "123456",
        rol: "organizador",
    },
];

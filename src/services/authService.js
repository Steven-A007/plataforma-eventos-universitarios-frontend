import { usuarios } from "../mocks/users";

const ESPERA_MS = 300;

// Los registros nuevos viven en memoria hasta que se conecte la API (CL18).
const usuariosRegistrados = [];

function esperar() {
    return new Promise((resolve) => setTimeout(resolve, ESPERA_MS));
}

function aUsuarioPublico({ id, nombre, correo, rol }) {
    return { id, nombre, correo, rol };
}

function crearToken(id) {
    return `fake-token-${id}`;
}

function buscarUsuario(correo) {
    const correoNormalizado = correo.trim().toLowerCase();
    return [...usuarios, ...usuariosRegistrados].find(
        (usuario) => usuario.correo.toLowerCase() === correoNormalizado,
    );
}

export async function loginFake({ email, password }) {
    await esperar();

    const usuario = buscarUsuario(email);

    if (!usuario || usuario.password !== password) {
        throw new Error("Correo o contraseña incorrectos");
    }

    return {
        token: crearToken(usuario.id),
        usuario: aUsuarioPublico(usuario),
    };
}

export async function registroFake({ nombre, email, password }) {
    await esperar();

    if (!nombre?.trim() || !email?.trim() || !password) {
        throw new Error("Completá todos los campos");
    }

    if (buscarUsuario(email)) {
        throw new Error("El correo ya está registrado");
    }

    const nuevoUsuario = {
        id: usuarios.length + usuariosRegistrados.length + 1,
        nombre: nombre.trim(),
        correo: email.trim().toLowerCase(),
        password,
        rol: "estudiante",
    };

    usuariosRegistrados.push(nuevoUsuario);

    return {
        token: crearToken(nuevoUsuario.id),
        usuario: aUsuarioPublico(nuevoUsuario),
    };
}

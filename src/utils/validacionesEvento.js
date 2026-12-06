const pad = (n) => String(n).padStart(2, "0");

export function hoyISO() {
    const hoy = new Date();
    return `${hoy.getFullYear()}-${pad(hoy.getMonth() + 1)}-${pad(hoy.getDate())}`;
}

export function fechaValida(fecha) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
    const fechaDate = new Date(`${fecha}T00:00:00`);
    return (
        !Number.isNaN(fechaDate.getTime()) &&
        fechaDate.toISOString().slice(0, 10) === fecha
    );
}

function validarTexto(valor, min, msgVacio, msgCorto) {
    const texto = valor?.trim() ?? "";
    if (!texto) return msgVacio;
    if (texto.length < min) return msgCorto;
    return "";
}

// Devuelve un objeto con un mensaje por campo inválido.
export function validarEvento(datos, { inscritos = 0 } = {}) {
    const errores = {};
    const fecha = datos.fecha ?? "";
    const cupo = Number(datos.cupo);

    const errTitulo = validarTexto(
        datos.titulo,
        3,
        "Ingresá el título",
        "El título debe tener al menos 3 caracteres",
    );
    if (errTitulo) errores.titulo = errTitulo;

    const errDesc = validarTexto(
        datos.descripcion,
        10,
        "Ingresá la descripción",
        "La descripción debe tener al menos 10 caracteres",
    );
    if (errDesc) errores.descripcion = errDesc;

    if (!fecha) errores.fecha = "Ingresá la fecha";
    else if (!fechaValida(fecha)) errores.fecha = "La fecha no es válida";
    else if (fecha < hoyISO())
        errores.fecha = "La fecha no puede estar en el pasado";

    const errLugar = validarTexto(
        datos.lugar,
        3,
        "Ingresá el lugar",
        "El lugar debe tener al menos 3 caracteres",
    );
    if (errLugar) errores.lugar = errLugar;

    if (!datos.cupo && datos.cupo !== 0) errores.cupo = "Ingresá el cupo";
    else if (!Number.isInteger(cupo) || cupo <= 0)
        errores.cupo = "El cupo debe ser un entero mayor a 0";
    else if (inscritos > 0 && cupo < inscritos)
        errores.cupo =
            "El cupo no puede ser menor a la cantidad de inscriptos";

    return errores;
}

export function hayErrores(errores) {
    return Object.keys(errores).length > 0;
}

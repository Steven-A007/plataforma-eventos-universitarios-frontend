const pad = (n) => String(n).padStart(2, "0");

export function hoyISO() {
    const hoy = new Date();
    return `${hoy.getFullYear()}-${pad(hoy.getMonth() + 1)}-${pad(hoy.getDate())}`;
}

export function fechaValida(fecha) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
    const fechaDate = new Date(`${fecha}T00:00:00Z`);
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
export function validarEvento(datos, { inscritos = 0, fechaOriginal = "" } = {}) {
    const errores = {};
    const fecha = datos.fecha ?? "";
    const cupo = Number(datos.cupo);

    const errTitulo = validarTexto(
        datos.titulo,
        1,
        "Ingresá el título",
        "Ingresá el título",
    );
    if (errTitulo) errores.titulo = errTitulo;
    else if (datos.titulo.trim().length > 150) errores.titulo = "Máximo 150 caracteres";

    const errDesc = validarTexto(
        datos.descripcion,
        1,
        "Ingresá la descripción",
        "Ingresá la descripción",
    );
    if (errDesc) errores.descripcion = errDesc;

    if (!fecha) errores.fecha = "Ingresá la fecha";
    else if (!fechaValida(fecha)) errores.fecha = "La fecha no es válida";
    else if (fecha < hoyISO() && fecha !== fechaOriginal)
        errores.fecha = "La fecha no puede estar en el pasado";

    const errLugar = validarTexto(
        datos.lugar,
        1,
        "Ingresá el lugar",
        "Ingresá el lugar",
    );
    if (errLugar) errores.lugar = errLugar;
    else if (datos.lugar.trim().length > 150) errores.lugar = "Máximo 150 caracteres";

    if (!datos.cupo && datos.cupo !== 0) errores.cupo = "Ingresá el cupo";
    else if (!Number.isInteger(cupo) || cupo <= 0 || cupo > 2147483647)
        errores.cupo = "El cupo debe ser un entero mayor a 0";
    else if (inscritos > 0 && cupo < inscritos)
        errores.cupo =
            "El cupo no puede ser menor a la cantidad de inscriptos";

    return errores;
}

export function hayErrores(errores) {
    return Object.keys(errores).length > 0;
}

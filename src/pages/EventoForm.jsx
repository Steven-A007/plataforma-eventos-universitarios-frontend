import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import Button from "../components/Button";
import Cargando from "../components/Cargando";
import FormField from "../components/FormField";
import TextareaField from "../components/TextareaField";
import { useAuth } from "../context/AuthContext";
import {
    actualizarEvento,
    crearEvento,
    obtenerEventoPorId,
} from "../services/eventosService";
import {
    hayErrores,
    hoyISO,
    validarEvento,
} from "../utils/validacionesEvento";

import { categorias } from "../utils/categorias";

const DATOS_INICIALES = {
    hora: "", categoria: "General", imagen_url: "",
    titulo: "",
    descripcion: "",
    fecha: "",
    lugar: "",
    cupo: "",
};

function VolverAlPanel() {
    return (
        <Link className="volver-panel" to="/organizador">
            <span aria-hidden="true">←</span> Volver al panel
        </Link>
    );
}

export default function EventoForm() {
    const { id } = useParams();
    const { usuario } = useAuth();
    const navigate = useNavigate();
    const esEdicion = Boolean(id);

    const [datos, setDatos] = useState(DATOS_INICIALES);
    const [errores, setErrores] = useState({});
    const [errorGeneral, setErrorGeneral] = useState("");
    const [errorCarga, setErrorCarga] = useState("");
    const [cargando, setCargando] = useState(esEdicion);
    const [guardando, setGuardando] = useState(false);
    const [inscritos, setInscritos] = useState(0);
    const [fechaOriginal, setFechaOriginal] = useState("");
    const [sinPermiso, setSinPermiso] = useState(false);

    useEffect(() => {
        if (!esEdicion) return;

        let activo = true;

        obtenerEventoPorId(id)
            .then((evento) => {
                if (!activo) return;

                if (evento.id_organizador !== usuario.id) {
                    setSinPermiso(true);
                    return;
                }

                setDatos({
                    titulo: evento.titulo,
                    descripcion: evento.descripcion,
                    fecha: evento.fecha,
                    lugar: evento.lugar,
                    cupo: String(evento.cupo),
                    hora: evento.hora || "", categoria: evento.categoria || "General", imagen_url: evento.imagen_url || "",
                });
                setInscritos(evento.cupo - evento.cupos_disponibles);
                setFechaOriginal(evento.fecha);
            })
            .catch((error) => {
                if (activo) setErrorCarga(error.message);
            })
            .finally(() => {
                if (activo) setCargando(false);
            });

        return () => {
            activo = false;
        };
    }, [esEdicion, id, usuario.id]);

    function cambiar({ target: { name, value } }) {
        setDatos((actual) => ({ ...actual, [name]: value }));
        setErrores((actual) =>
            actual[name] ? { ...actual, [name]: "" } : actual,
        );
    }

    async function enviar(evento) {
        evento.preventDefault();

        const nuevosErrores = validarEvento(datos, { inscritos, fechaOriginal });
        setErrores(nuevosErrores);
        if (hayErrores(nuevosErrores)) return;

        setErrorGeneral("");
        setGuardando(true);

        try {
            if (esEdicion) {
                await actualizarEvento(id, datos);
            } else {
                await crearEvento(datos);
            }

            navigate("/organizador", {
                state: {
                    mensaje: esEdicion
                        ? "Evento actualizado correctamente"
                        : "Evento creado correctamente",
                },
            });
        } catch (error) {
            setErrorGeneral(error.message);
        } finally {
            setGuardando(false);
        }
    }

    if (sinPermiso) {
        return <Navigate to="/acceso-denegado" replace />;
    }

    if (cargando || errorCarga) {
        return (
            <section className="evento-form">
                <VolverAlPanel />
                <h1>Editar evento</h1>
                {cargando ? (
                    <Cargando texto="Cargando evento..." />
                ) : (
                    <p className="form-error" role="alert">
                        {errorCarga}
                    </p>
                )}
            </section>
        );
    }

    const textoBoton = guardando
        ? "Guardando..."
        : esEdicion
          ? "Guardar cambios"
          : "Crear evento";

    return (
        <section className="evento-form">
            <VolverAlPanel />
            <h1>{esEdicion ? "Editar evento" : "Crear evento"}</h1>

            <form onSubmit={enviar} noValidate>
                <FormField
                    etiqueta="Título"
                    name="titulo"
                    value={datos.titulo}
                    onChange={cambiar}
                    error={errores.titulo}
                    placeholder="Ej. Hackathon Universitario 2026"
                    required
                />

                <TextareaField
                    etiqueta="Descripción"
                    name="descripcion"
                    value={datos.descripcion}
                    onChange={cambiar}
                    error={errores.descripcion}
                    placeholder="Contá de qué se trata y a quién está dirigido."
                    required
                />

                <div className="form-grid">
                    <FormField
                        etiqueta="Fecha"
                        tipo="date"
                        name="fecha"
                        value={datos.fecha}
                        onChange={cambiar}
                        error={errores.fecha}
                        min={fechaOriginal && fechaOriginal < hoyISO() ? fechaOriginal : hoyISO()}
                        required
                    />
                    <FormField
                        etiqueta="Cupo"
                        tipo="number"
                        name="cupo"
                        value={datos.cupo}
                        onChange={cambiar}
                        error={errores.cupo}
                        min={1}
                        step={1}
                        inputMode="numeric"
                        placeholder="Ej. 50"
                        required
                    />
                </div>

                <FormField
                    etiqueta="Lugar"
                    name="lugar"
                    value={datos.lugar}
                    onChange={cambiar}
                    error={errores.lugar}
                    placeholder="Ej. Auditorio Central"
                    required
                />

                <FormField etiqueta="Hora (opcional)" tipo="time" name="hora" value={datos.hora} onChange={cambiar} />
                <div className="form-field"><label htmlFor="categoria">Categoría</label><select id="categoria" name="categoria" value={datos.categoria} onChange={cambiar}>{categorias.map(c => <option key={c}>{c}</option>)}</select></div>
                <FormField etiqueta="Imagen (URL HTTPS opcional)" tipo="url" name="imagen_url" value={datos.imagen_url} onChange={cambiar} maxLength={1000} />
                {errorGeneral && (
                    <p className="form-error" role="alert">
                        {errorGeneral}
                    </p>
                )}

                <div className="form-acciones">
                    <Link className="btn btn-secundario" to="/organizador">
                        Cancelar
                    </Link>
                    <Button texto={textoBoton} type="submit" disabled={guardando} />
                </div>
            </form>
        </section>
    );
}

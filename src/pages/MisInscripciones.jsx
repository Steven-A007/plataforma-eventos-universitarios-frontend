import { useEffect, useState } from "react";
import { Link } from "react-router";
import Cargando from "../components/Cargando";
import Icono from "../components/Icono";
import {
    cancelarInscripcion,
    listarMisInscripciones,
} from "../services/inscripcionesService";
import formatearFecha from "../utils/formatearFecha";

import { hoyISO } from "../utils/validacionesEvento";

function InscripcionItem({ inscripcion, cancelando, onCancelar }) {
    const { evento } = inscripcion;

    return (
        <li className="evento-item">
            <div>
                <h2>{evento.titulo}</h2>
                <p className="evento-meta">
                    <span>
                        <Icono nombre="calendario" />
                        {formatearFecha(evento.fecha)}
                    </span>
                    <span>
                        <Icono nombre="location" />
                        {evento.lugar}
                    </span>
                </p>
                {(
                    <p className="evento-cupo">
                        <span className="evento-badge">{inscripcion.cancelada ? "Cancelada" : inscripcion.asistio ? "Asistencia registrada" : evento.fecha < hoyISO() ? "Sin asistencia registrada" : "Inscrito"}</span>
                    </p>
                )}
            </div>
            <div className="evento-acciones">
                <Link className="btn btn-secundario" to={`/eventos/${evento.id}`}>
                    Ver evento
                </Link>
                <button
                    type="button"
                    className="btn btn-secundario"
                    disabled={cancelando || inscripcion.cancelada || evento.fecha < hoyISO()}
                    onClick={() => onCancelar(inscripcion)}
                >
                    {inscripcion.cancelada ? "Cancelada" : evento.fecha < hoyISO() ? "Evento finalizado" : cancelando ? "Cancelando..." : "Cancelar inscripción"}
                </button>
            </div>
        </li>
    );
}

export default function MisInscripciones() {
    const [estado, setEstado] = useState({ cargando: true, inscripciones: [], error: "" });
    const [cancelandoId, setCancelandoId] = useState(null);
    const [aviso, setAviso] = useState("");
    const [errorCancelar, setErrorCancelar] = useState("");

    useEffect(() => {
        let activo = true;

        listarMisInscripciones()
            .then((inscripciones) => {
                if (activo) setEstado({ cargando: false, inscripciones, error: "" });
            })
            .catch((fallo) => {
                if (activo) setEstado({ cargando: false, inscripciones: [], error: fallo.message });
            });

        return () => {
            activo = false;
        };
    }, []);

    async function cancelar(inscripcion) {
        const { titulo } = inscripcion.evento;
        if (!window.confirm(`¿Cancelar tu inscripción a "${titulo}"?`)) return;

        setAviso("");
        setErrorCancelar("");
        setCancelandoId(inscripcion.id);

        try {
            await cancelarInscripcion(inscripcion.id_evento);
            setEstado((actual) => ({
                ...actual,
                inscripciones: actual.inscripciones.map(i => i.id === inscripcion.id ? { ...i, cancelada: true, asistio: false } : i),
            }));
            setAviso(`Cancelaste tu inscripción a "${titulo}".`);
        } catch (fallo) {
            setErrorCancelar(fallo.message);
        } finally {
            setCancelandoId(null);
        }
    }

    const { cargando, inscripciones, error } = estado;

    return (
        <section className="organizador-panel">
            <div className="panel-head">
                <div>
                    <h1>Mis inscripciones</h1>
                    <p>Los eventos a los que te inscribiste.</p>
                </div>
            </div>

            {aviso && (
                <p className="aviso-exito" role="status">
                    {aviso}
                </p>
            )}

            {errorCancelar && (
                <p className="form-error" role="alert">
                    {errorCancelar}
                </p>
            )}

            {cargando && <Cargando texto="Cargando inscripciones..." />}

            {!cargando && error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && !error && inscripciones.length === 0 && (
                <div className="evento-vacio">
                    <p>Todavía no te inscribiste a ningún evento.</p>
                    <Link className="btn" to="/eventos">
                        Ver eventos
                    </Link>
                </div>
            )}

            {inscripciones.length > 0 && (
                <ul className="evento-lista">
                    {inscripciones.map((inscripcion) => (
                        <InscripcionItem
                            key={inscripcion.id}
                            inscripcion={inscripcion}
                            cancelando={cancelandoId !== null}
                            onCancelar={cancelar}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}

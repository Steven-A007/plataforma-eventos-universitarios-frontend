import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import InscritosTable from "../components/InscritosTable";
import { useAuth } from "../context/AuthContext";
import {
    marcarAsistencia,
    obtenerInscritosEvento,
} from "../services/inscripcionesService";

export default function EventoInscritos() {
    const { id } = useParams();
    const { usuario } = useAuth();
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [actualizandoId, setActualizandoId] = useState(null);

    useEffect(() => {
        let activo = true;

        obtenerInscritosEvento(id, usuario.id)
            .then((respuesta) => {
                if (activo) setDatos(respuesta);
            })
            .catch((fallo) => {
                if (activo) setError(fallo.message);
            })
            .finally(() => {
                if (activo) setCargando(false);
            });

        return () => {
            activo = false;
        };
    }, [id, usuario.id]);

    async function manejarAsistencia(idInscripcion, asistio) {
        setError("");
        setActualizandoId(idInscripcion);

        try {
            await marcarAsistencia(idInscripcion, asistio, usuario.id);
            setDatos((actual) => ({
                ...actual,
                inscritos: actual.inscritos.map((item) =>
                    item.id === idInscripcion ? { ...item, asistio } : item
                ),
            }));
        } catch (fallo) {
            setError(fallo.message);
        } finally {
            setActualizandoId(null);
        }
    }

    return (
        <section className="organizador-panel">
            <p>
                <Link to="/organizador">← Volver al panel</Link>
            </p>

            <div className="panel-head">
                <div>
                    <h1>Inscritos{datos?.titulo ? `: ${datos.titulo}` : ""}</h1>
                    {datos && (
                        <p>
                            Total inscritos:{" "}
                            <strong>{datos.total_inscritos}</strong> de{" "}
                            <strong>{datos.cupo}</strong> cupos
                        </p>
                    )}
                </div>
            </div>

            {cargando && <p role="status">Cargando inscritos...</p>}

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && datos && (
                datos.inscritos.length === 0 ? (
                    <div className="evento-vacio">
                        <p>Todavía no hay estudiantes inscritos en este evento.</p>
                    </div>
                ) : (
                    <InscritosTable
                        inscritos={datos.inscritos}
                        onToggleAsistencia={manejarAsistencia}
                        actualizandoId={actualizandoId}
                    />
                )
            )}
        </section>
    );
}

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import InscritosTable from "../components/InscritosTable";
import { useAuth } from "../context/AuthContext";
import { obtenerEvento } from "../services/eventService";
import { listarInscritos, marcarAsistencia } from "../services/inscripcionesService";
import formatearFecha from "../utils/formatearFecha";

export default function InscritosEvento() {
    const { id } = useParams();
    const { usuario } = useAuth();

    // El resultado guarda el id al que pertenece, así "cargando" se calcula solo al cambiar de evento.
    const [resultado, setResultado] = useState(null);
    const [guardandoId, setGuardandoId] = useState(null);
    const [errorAsistencia, setErrorAsistencia] = useState("");

    useEffect(() => {
        let activo = true;

        Promise.all([obtenerEvento(id), listarInscritos(id, usuario)])
            .then(([evento, datos]) => {
                if (activo) setResultado({ id, evento, datos, error: "" });
            })
            .catch((fallo) => {
                if (activo) setResultado({ id, evento: null, datos: null, error: fallo.message });
            });

        return () => {
            activo = false;
        };
    }, [id, usuario]);

    async function cambiarAsistencia(inscrito, asistio) {
        setErrorAsistencia("");
        setGuardandoId(inscrito.id);

        try {
            const actualizada = await marcarAsistencia(inscrito.id, asistio, usuario);
            setResultado((actual) => ({
                ...actual,
                datos: {
                    ...actual.datos,
                    inscritos: actual.datos.inscritos.map((i) =>
                        i.id === actualizada.id ? { ...i, asistio: actualizada.asistio } : i,
                    ),
                },
            }));
        } catch (fallo) {
            setErrorAsistencia(fallo.message);
        } finally {
            setGuardandoId(null);
        }
    }

    if (resultado?.id !== id) {
        return (
            <section>
                <p role="status">Cargando inscritos...</p>
            </section>
        );
    }

    if (resultado.error) {
        return (
            <section className="organizador-panel">
                <h1>Inscritos</h1>
                <p className="form-error" role="alert">
                    {resultado.error}
                </p>
                <p>
                    <Link to="/organizador">Volver al panel</Link>
                </p>
            </section>
        );
    }

    const { evento, datos } = resultado;
    const asistentes = datos.inscritos.filter((i) => i.asistio).length;

    return (
        <section className="organizador-panel">
            <p>
                <Link className="volver-panel" to="/organizador">
                    ← Volver al panel
                </Link>
            </p>

            <div className="panel-head">
                <div>
                    <h1>Inscritos: {evento.titulo}</h1>
                    <p>{formatearFecha(evento.fecha)} · {evento.lugar}</p>
                </div>
            </div>

            <p className="resumen-inscritos">
                {datos.total_inscritos} de {datos.cupo} cupos ocupados · {asistentes} con asistencia
                marcada
            </p>

            {errorAsistencia && (
                <p className="form-error" role="alert">
                    {errorAsistencia}
                </p>
            )}

            {datos.inscritos.length === 0 ? (
                <p className="panel-vacio">Todavía no hay estudiantes inscritos en este evento.</p>
            ) : (
                <div className="tabla-scroll">
                    <InscritosTable
                        inscritos={datos.inscritos}
                        onCambiarAsistencia={cambiarAsistencia}
                        guardandoId={guardandoId}
                    />
                </div>
            )}
        </section>
    );
}

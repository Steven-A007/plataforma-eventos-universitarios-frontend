import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router";
import Button from "../components/Button";
import Cargando from "../components/Cargando";
import { useAuth } from "../context/AuthContext";
import { inscribirse, obtenerEventoPorId } from "../services/eventosService";
import { listarMisInscripciones } from "../services/inscripcionesService";
import formatearFecha from "../utils/formatearFecha";
import { hoyISO } from "../utils/validacionesEvento";
import textoCupos from "../utils/textoCupos";

// Carga el evento y, si es estudiante, si ya está inscrito (para no mostrar "Inscribirme" a quien ya lo hizo).
async function cargarEvento(id, esEstudiante) {
    const [evento, inscripciones] = await Promise.all([
        obtenerEventoPorId(id),
        esEstudiante ? listarMisInscripciones() : [],
    ]);
    const inscrito = inscripciones.some((i) => i.id_evento === evento.id && !i.cancelada);
    return { evento, inscrito };
}

export default function EventoDetalle() {
    const { id } = useParams();
    const { usuario } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const esEstudiante = usuario?.rol === "estudiante";

    // El resultado guarda el id al que pertenece, así "cargando" se calcula solo al cambiar de evento.
    const [resultado, setResultado] = useState(null);
    const [inscribiendo, setInscribiendo] = useState(false);
    const [errorInscripcion, setErrorInscripcion] = useState("");

    useEffect(() => {
        let activo = true;

        cargarEvento(id, esEstudiante)
            .then((datos) => {
                if (activo) setResultado({ id, ...datos, error: "" });
            })
            .catch((fallo) => {
                if (activo) {
                    setResultado({
                        id,
                        evento: null,
                        inscrito: false,
                        error: fallo.message,
                        estado: fallo.estado,
                    });
                }
            });

        return () => {
            activo = false;
        };
    }, [id, esEstudiante]);

    async function inscribirme() {
        if (!usuario) {
            navigate("/login", { state: { from: location } });
            return;
        }

        setErrorInscripcion("");
        setInscribiendo(true);

        try {
            const { cupos_disponibles } = await inscribirse(id);
            setResultado((actual) => ({
                ...actual,
                evento: { ...actual.evento, cupos_disponibles },
                inscrito: true,
            }));
        } catch (fallo) {
            setErrorInscripcion(fallo.message);

            // 409: el cupo se agotó o ya estaba inscrito. Se vuelve a consultar para que la pantalla
            // refleje el estado real (botón deshabilitado y cupos actualizados).
            if (fallo.estado === 409) {
                try {
                    const datos = await cargarEvento(id, true);
                    setResultado((actual) => ({ ...actual, ...datos }));
                } catch {
                    // Si falla la recarga se mantiene el mensaje de error original.
                }
            }
        } finally {
            setInscribiendo(false);
        }
    }

    if (resultado?.id !== id) {
        return (
            <section>
                <Cargando texto="Cargando evento..." />
            </section>
        );
    }

    if (resultado.estado === 403) {
        return <Navigate to="/acceso-denegado" replace />;
    }

    if (resultado.error) {
        return (
            <section>
                <h1>Evento</h1>
                <p className="form-error" role="alert">
                    {resultado.error}
                </p>
                <p>
                    <Link to="/eventos">Volver a eventos</Link>
                </p>
            </section>
        );
    }

    const { evento, inscrito } = resultado;
    const lleno = evento.cupos_disponibles === 0;
    const finalizado = evento.fecha < hoyISO();
    const esOrganizador = usuario?.rol === "organizador";

    let textoBoton = "Inscribirme";
    if (inscrito) textoBoton = "Ya estás inscrito";
    else if (inscribiendo) textoBoton = "Inscribiendo...";
    else if (finalizado) textoBoton = "Evento finalizado";
    else if (lleno) textoBoton = "Cupo completo";

    return (
        <section className="evento-detalle">
            <p>
                <Link to="/eventos">← Volver a eventos</Link>
            </p>

            {evento.imagen_url && <img className="evento-imagen detalle-imagen" src={evento.imagen_url} alt="" referrerPolicy="no-referrer" />}
            <p className="categoria-evento">{evento.categoria || "General"}</p>
            <h1>{evento.titulo}</h1>
            <p>{evento.descripcion}</p>

            <dl>
                <dt>Fecha</dt>
                <dd>{formatearFecha(evento.fecha)} {evento.hora && `· ${evento.hora}`}</dd>
                <dt>Lugar</dt>
                <dd>{evento.lugar}</dd>
                <dt>Cupos</dt>
                <dd className={lleno ? "evento-cupos--lleno" : undefined}>
                    {textoCupos(evento.cupos_disponibles)} de {evento.cupo}
                </dd>
            </dl>

            {esOrganizador ? (
                <p>Los organizadores no pueden inscribirse a eventos.</p>
            ) : (
                <Button
                    texto={textoBoton}
                    onClick={inscribirme}
                    disabled={inscribiendo || inscrito || lleno || finalizado}
                    aria-busy={inscribiendo}
                />
            )}

            {inscrito && !errorInscripcion && (
                <p className="form-success" role="status">
                    ¡Estás inscrito en este evento!
                </p>
            )}

            {lleno && !inscrito && !esOrganizador && !errorInscripcion && (
                <p className="aviso-error" role="status">
                    Este evento ya no tiene cupos disponibles.
                </p>
            )}

            {errorInscripcion && (
                <p className="aviso-error" role="alert">
                    {errorInscripcion}
                </p>
            )}
        </section>
    );
}

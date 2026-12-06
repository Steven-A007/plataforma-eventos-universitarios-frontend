import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { inscribirseFake, obtenerEventoFake } from "../services/eventosService";
import formatearFecha from "../utils/formatearFecha";
import textoCupos from "../utils/textoCupos";

export default function EventoDetalle() {
    const { id } = useParams();
    const { usuario } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // El resultado guarda el id al que pertenece, así "cargando" se calcula solo al cambiar de evento.
    const [resultado, setResultado] = useState(null);
    const [inscrito, setInscrito] = useState(false);
    const [inscribiendo, setInscribiendo] = useState(false);
    const [errorInscripcion, setErrorInscripcion] = useState("");

    useEffect(() => {
        let activo = true;

        obtenerEventoFake(id)
            .then((evento) => {
                if (activo) setResultado({ id, evento, error: "" });
            })
            .catch((fallo) => {
                if (activo) setResultado({ id, evento: null, error: fallo.message });
            });

        return () => {
            activo = false;
        };
    }, [id]);

    async function inscribirme() {
        if (!usuario) {
            navigate("/login", { state: { from: location } });
            return;
        }

        setErrorInscripcion("");
        setInscribiendo(true);

        try {
            const { cupos_disponibles } = await inscribirseFake(id, usuario.id);
            setResultado((actual) => ({
                ...actual,
                evento: { ...actual.evento, cupos_disponibles },
            }));
            setInscrito(true);
        } catch (fallo) {
            setErrorInscripcion(fallo.message);
        } finally {
            setInscribiendo(false);
        }
    }

    if (resultado?.id !== id) {
        return (
            <section>
                <p role="status">Cargando evento...</p>
            </section>
        );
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

    const { evento } = resultado;
    const lleno = evento.cupos_disponibles === 0;
    const esOrganizador = usuario?.rol === "organizador";

    let textoBoton = "Inscribirme";
    if (inscrito) textoBoton = "Ya estás inscrito";
    else if (inscribiendo) textoBoton = "Inscribiendo...";
    else if (lleno) textoBoton = "Cupo completo";

    return (
        <section className="evento-detalle">
            <p>
                <Link to="/eventos">← Volver a eventos</Link>
            </p>

            <h1>{evento.titulo}</h1>
            <p>{evento.descripcion}</p>

            <dl>
                <dt>Fecha</dt>
                <dd>{formatearFecha(evento.fecha)}</dd>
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
                    disabled={inscribiendo || inscrito || lleno}
                />
            )}

            {inscrito && (
                <p className="form-success" role="status">
                    ¡Te inscribiste correctamente!
                </p>
            )}

            {errorInscripcion && (
                <p className="form-error" role="alert">
                    {errorInscripcion}
                </p>
            )}
        </section>
    );
}

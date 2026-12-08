import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import Cargando from "../components/Cargando";
import Icono from "../components/Icono";
import { listarEventosDelOrganizador, eliminarEvento } from "../services/eventosService";
import { hoyISO } from "../utils/validacionesEvento";

const FILTROS = [
    ["proximos", "Próximos"],
    ["pasados", "Pasados"],
];

function formatearFecha(fecha) {
    return new Intl.DateTimeFormat("es", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(new Date(`${fecha}T00:00:00`));
}

function estadoCupo({ cupo, cupos_disponibles }) {
    if (cupos_disponibles === 0) {
        return { clase: "agotado", etiqueta: "Agotado" };
    }
    if (cupos_disponibles <= cupo * 0.25) {
        return { clase: "pocos", etiqueta: "Últimos cupos" };
    }
    return { clase: "disponible", etiqueta: "Disponible" };
}

function EventoItem({ evento, onEliminar, eliminando }) {
    const estado = estadoCupo(evento);
    const cupoTexto = `${evento.cupos_disponibles} de ${evento.cupo} cupos disponibles`;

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
                <div className="evento-cupo">
                    <span className={`evento-badge ${estado.clase}`}>
                        {estado.etiqueta}
                    </span>
                    <span>{cupoTexto}</span>
                </div>
                <progress
                    className={`cupo-barra ${estado.clase}`}
                    max={evento.cupo}
                    value={evento.cupos_disponibles}
                    aria-label={cupoTexto}
                />
            </div>
            <div className="evento-acciones">
                <Link
                    className="btn btn-secundario"
                    to={`/organizador/eventos/${evento.id}/inscritos`}
                >
                    Inscritos
                </Link>
                <Link
                    className="btn btn-secundario"
                    to={`/organizador/eventos/${evento.id}/editar`}
                >
                    Editar
                </Link>
                <button type="button" className="btn btn-peligro" disabled={eliminando} onClick={() => onEliminar(evento)}>
                    {eliminando ? "Procesando..." : "Eliminar"}
                </button>
            </div>
        </li>
    );
}

export default function Organizador() {
    const { usuario } = useAuth();
    const location = useLocation();
    const [eventos, setEventos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [eliminando, setEliminando] = useState(null);
    const [errorAccion, setErrorAccion] = useState("");
    const [aviso, setAviso] = useState("");
    const [filtro, setFiltro] = useState("proximos");

    useEffect(() => {
        let activo = true;

        listarEventosDelOrganizador(usuario.id)
            .then((lista) => {
                if (activo) setEventos(lista);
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
    }, [usuario.id]);

    async function borrar(evento) {
        if (!window.confirm(`¿Eliminar "${evento.titulo}"? También se eliminarán sus inscripciones.`)) return;
        setEliminando(evento.id);
        setErrorAccion("");
        setAviso("");
        try {
            await eliminarEvento(evento.id);
            setEventos((actual) => actual.filter((e) => e.id !== evento.id));
            setAviso("Evento eliminado correctamente.");
        } catch (fallo) {
            setErrorAccion(fallo.message);
        } finally {
            setEliminando(null);
        }
    }

    const eventosVisibles = useMemo(() => {
        const texto = busqueda.trim().toLowerCase();
        const hoy = hoyISO();

        return eventos.filter((evento) => {
            const coincideTexto =
                !texto ||
                `${evento.titulo} ${evento.lugar}`.toLowerCase().includes(texto);
            const esProximo = evento.fecha >= hoy;
            return coincideTexto && (filtro === "proximos" ? esProximo : !esProximo);
        });
    }, [eventos, busqueda, filtro]);

    const mensaje = aviso || (errorAccion ? "" : location.state?.mensaje);
    const mensajeVacio = busqueda.trim()
        ? "No hay eventos que coincidan con la búsqueda."
        : filtro === "pasados"
          ? "Todavía no tenés eventos pasados."
          : "No hay eventos para mostrar.";

    return (
        <section className="organizador-panel">
            <div className="panel-head">
                <div>
                    <h1>Panel del organizador</h1>
                    <p>Administrá los eventos que creaste.</p>
                </div>
                <Link className="btn" to="/organizador/eventos/nuevo">
                    Crear evento
                </Link>
            </div>

            {!cargando && !error && <div className="resumen-grid">
                {[["Eventos creados", eventos.length], ["Inscripciones activas", eventos.reduce((s,e)=>s+e.cupo-e.cupos_disponibles,0)], ["Próximos", eventos.filter(e=>e.fecha>=hoyISO()).length], ["Finalizados", eventos.filter(e=>e.fecha<hoyISO()).length]].map(([t,n])=><article key={t}><strong>{n}</strong><span>{t}</span></article>)}
            </div>}
            {!cargando && !error && eventos.length > 0 && <div className="resumen-grafico"><h2>Ocupación por evento</h2>{eventos.map(e=><div key={e.id}><span>{e.titulo} · {e.cupo-e.cupos_disponibles}/{e.cupo} inscritos</span><progress aria-label={`Ocupación de ${e.titulo}`} max={e.cupo} value={e.cupo-e.cupos_disponibles}/></div>)}</div>}
            {mensaje && (
                <p className="aviso-exito" role="status">
                    {mensaje}
                </p>
            )}

            {errorAccion && <p className="form-error" role="alert">{errorAccion}</p>}

            {cargando && <Cargando texto="Cargando eventos..." />}

            {!cargando && error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && !error && eventos.length === 0 && (
                <div className="evento-vacio">
                    <p>Todavía no creaste eventos.</p>
                    <Link className="btn" to="/organizador/eventos/nuevo">
                        Crear el primero
                    </Link>
                </div>
            )}

            {!cargando && !error && eventos.length > 0 && (
                <>
                    <search className="panel-toolbar">
                        <label
                            className="visually-hidden"
                            htmlFor="buscar-eventos"
                        >
                            Buscar eventos
                        </label>
                        <input
                            id="buscar-eventos"
                            type="search"
                            placeholder="Buscar por título o lugar"
                            value={busqueda}
                            onChange={(evento) =>
                                setBusqueda(evento.target.value)
                            }
                        />
                        <div
                            className="panel-tabs"
                            role="group"
                            aria-label="Filtrar por fecha"
                        >
                            {FILTROS.map(([valor, etiqueta]) => (
                                <button
                                    key={valor}
                                    type="button"
                                    aria-pressed={filtro === valor}
                                    onClick={() => setFiltro(valor)}
                                >
                                    {etiqueta}
                                </button>
                            ))}
                        </div>
                    </search>

                    {eventosVisibles.length === 0 ? (
                        <p className="panel-vacio">{mensajeVacio}</p>
                    ) : (
                        <ul className="evento-lista">
                            {eventosVisibles.map((evento) => (
                                <EventoItem key={evento.id} evento={evento} onEliminar={borrar} eliminando={eliminando !== null} />
                            ))}
                        </ul>
                    )}
                </>
            )}
        </section>
    );
}

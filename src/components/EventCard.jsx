import { Link } from "react-router";
import formatearFecha from "../utils/formatearFecha";
import textoCupos from "../utils/textoCupos";

import { hoyISO } from "../utils/validacionesEvento";

export default function EventCard({ evento }) {
    const lleno = evento.cupos_disponibles === 0;

    return (
        <article className="evento-card">
            {evento.imagen_url && <img className="evento-imagen" src={evento.imagen_url} alt="" loading="lazy" referrerPolicy="no-referrer" />}
            <span className="categoria-evento">{evento.categoria || "General"} · {evento.fecha < hoyISO() ? "Finalizado" : lleno ? "Lleno" : "Disponible"}</span>
            <h3>{evento.titulo}</h3>
            <p>Fecha: {formatearFecha(evento.fecha)} {evento.hora && `· ${evento.hora}`}</p>
            <p>Lugar: {evento.lugar}</p>
            <p className={lleno ? "evento-cupos evento-cupos--lleno" : "evento-cupos"}>
                {textoCupos(evento.cupos_disponibles)}
            </p>
            <progress className="cupo-barra disponible" max={evento.cupo} value={evento.cupos_disponibles} aria-label="Cupos disponibles" />
            <Link className="btn" to={`/eventos/${evento.id}`}>
                Ver detalle
            </Link>
        </article>
    );
}

import { Link } from "react-router";
import formatearFecha from "../utils/formatearFecha";
import textoCupos from "../utils/textoCupos";

export default function EventCard({ evento }) {
    const lleno = evento.cupos_disponibles === 0;

    return (
        <article className="evento-card">
            <h3>{evento.titulo}</h3>
            <p>Fecha: {formatearFecha(evento.fecha)}</p>
            <p>Lugar: {evento.lugar}</p>
            <p className={lleno ? "evento-cupos evento-cupos--lleno" : "evento-cupos"}>
                {textoCupos(evento.cupos_disponibles)}
            </p>
            <Link className="btn" to={`/eventos/${evento.id}`}>
                Ver detalle
            </Link>
        </article>
    );
}

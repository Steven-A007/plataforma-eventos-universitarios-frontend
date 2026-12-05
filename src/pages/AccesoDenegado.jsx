import { Link } from "react-router";

export default function AccesoDenegado() {
    return (
        <section>
            <h1>403</h1>
            <p>No tenés permiso para acceder a esta página.</p>
            <p>
                <Link to="/eventos">Volver a Eventos</Link>
            </p>
        </section>
    );
}

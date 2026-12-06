import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { listarEventosFake } from "../services/eventosService";

function Eventos() {
  const [estado, setEstado] = useState({ cargando: true, eventos: [], error: "" });

  useEffect(() => {
    let activo = true;

    listarEventosFake()
      .then((eventos) => {
        if (activo) setEstado({ cargando: false, eventos, error: "" });
      })
      .catch((fallo) => {
        if (activo) setEstado({ cargando: false, eventos: [], error: fallo.message });
      });

    return () => {
      activo = false;
    };
  }, []);

  const { cargando, eventos, error } = estado;

  return (
    <section>
      <h1>Eventos</h1>

      {cargando && <p role="status">Cargando eventos...</p>}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && eventos.length === 0 && (
        <p>Todavía no hay eventos publicados.</p>
      )}

      {eventos.length > 0 && (
        <div className="eventos-lista">
          {eventos.map((evento) => (
            <EventCard key={evento.id} evento={evento} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Eventos;

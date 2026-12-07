import { useEffect, useState } from "react";
import Cargando from "../components/Cargando";
import EventCard from "../components/EventCard";
import { listarEventos } from "../services/eventosService";

function Eventos() {
  const [estado, setEstado] = useState({ cargando: true, eventos: [], error: "" });

  useEffect(() => {
    let activo = true;

    listarEventos()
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

      {cargando && <Cargando texto="Cargando eventos..." />}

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

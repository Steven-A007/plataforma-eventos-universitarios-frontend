import { useEffect, useState } from "react";
import Cargando from "../components/Cargando";
import EventCard from "../components/EventCard";
import { listarEventos } from "../services/eventosService";

import { categorias } from "../utils/categorias";
import { hoyISO } from "../utils/validacionesEvento";

function Eventos() {
  const [buscar, setBuscar] = useState("");
  const [categoria, setCategoria] = useState("");
  const [fecha, setFecha] = useState("");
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

  const visibles = eventos.filter(e => `${e.titulo} ${e.lugar}`.toLowerCase().includes(buscar.trim().toLowerCase()) && (!categoria || (e.categoria || "General") === categoria) && (!fecha || (fecha === "proximos" ? e.fecha >= hoyISO() : e.fecha < hoyISO())));
  return (
    <section>
      <h1>Eventos universitarios</h1><p>Descubre las actividades de tu universidad.</p>
      <div className="catalogo-filtros">
        <input type="search" aria-label="Buscar eventos" placeholder="Buscar por título o lugar" value={buscar} onChange={e=>setBuscar(e.target.value)} />
        <select aria-label="Categoría" value={categoria} onChange={e=>setCategoria(e.target.value)}><option value="">Todas las categorías</option>{categorias.map(c=><option key={c}>{c}</option>)}</select>
        <select aria-label="Fecha" value={fecha} onChange={e=>setFecha(e.target.value)}><option value="">Todas las fechas</option><option value="proximos">Próximos</option><option value="pasados">Pasados</option></select>
      </div>

      {cargando && <Cargando texto="Cargando eventos..." />}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && eventos.length === 0 && (
        <p>Todavía no hay eventos publicados.</p>
      )}

      {!cargando && !error && eventos.length > 0 && visibles.length === 0 && <p>No hay coincidencias.</p>}
      {visibles.length > 0 && (
        <div className="eventos-lista">
          {visibles.map((evento) => (
            <EventCard key={evento.id} evento={evento} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Eventos;

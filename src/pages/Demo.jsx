import { events } from "../mocks/Events";
import { inscritos } from "../mocks/Inscritosns";
import EventCard from "../components/EventCard";
import FormField from "../components/FormField";
import Button from "../components/Button";
import InscritosTable from "../components/InscritosTable";

export default function Demo() {
return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
    <h1>Componentes base (datos falsos)</h1>

    <h2>Eventos</h2>
    {events.map((e) => (
        <EventCard key={e.id} evento={e} />
    ))}

    <h2>Formulario</h2>
    <FormField etiqueta="Nombre" />
    <FormField etiqueta="Correo" tipo="email" error="Correo inválido" />
    <Button texto="Enviar" />

    <h2>Inscritos</h2>
    <InscritosTable inscritos={inscritos} />
    </div>
);
}
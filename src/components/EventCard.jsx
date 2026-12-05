import Button from "./Button";

export default function EventCard({ evento }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
      }}
    >
      <h3>{evento.titulo}</h3>
      <p>Fecha: {evento.fecha}</p>
      <p>Lugar: {evento.lugar}</p>
      <p>{evento.descripcion}</p>
      <Button texto="Inscribirme" onClick={() => alert("Inscrito (falso)")} />
    </div>
  );
}
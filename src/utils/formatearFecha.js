// Convierte "2026-12-15" en "15 de diciembre de 2026".
// Se arma con año/mes/día a mano para evitar el desfase de zona horaria de new Date("YYYY-MM-DD").
export default function formatearFecha(fecha) {
    const [anio, mes, dia] = fecha.split("-").map(Number);
    return new Date(anio, mes - 1, dia).toLocaleDateString("es-BO", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export default function textoCupos(cuposDisponibles) {
    if (cuposDisponibles === 0) return "Cupo completo";
    if (cuposDisponibles === 1) return "1 cupo disponible";
    return `${cuposDisponibles} cupos disponibles`;
}

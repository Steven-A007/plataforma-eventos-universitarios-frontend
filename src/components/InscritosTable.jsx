// Si se pasa `onCambiarAsistencia` se agrega la columna "Asistió" con una casilla por inscrito.
export default function InscritosTable({ inscritos, onCambiarAsistencia, guardandoId }) {
    const conAsistencia = typeof onCambiarAsistencia === "function";

    return (
        <table
            className="tabla-inscritos"
            border={1}
            cellPadding={8}
            style={{ borderCollapse: "collapse", width: "100%" }}
        >
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Carrera</th>
                    {conAsistencia && <th>Asistió</th>}
                </tr>
            </thead>
            <tbody>
                {inscritos.map((i) => (
                    <tr key={i.id}>
                        <td>{i.nombre}</td>
                        <td>{i.correo}</td>
                        <td>{i.carrera}</td>
                        {conAsistencia && (
                            <td>
                                <input
                                    type="checkbox"
                                    checked={Boolean(i.asistio)}
                                    disabled={guardandoId === i.id}
                                    aria-label={`Marcar asistencia de ${i.nombre}`}
                                    onChange={(evento) =>
                                        onCambiarAsistencia(i, evento.target.checked)
                                    }
                                />
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

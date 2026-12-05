export default function InscritosTable({ inscritos }) {
return (
    <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
    <thead>
        <tr>
        <th>Nombre</th>
        <th>Correo</th>
        <th>Carrera</th>
        </tr>
    </thead>
    <tbody>
        {inscritos.map((i) => (
        <tr key={i.id}>
            <td>{i.nombre}</td>
            <td>{i.correo}</td>
            <td>{i.carrera}</td>
        </tr>
        ))}
    </tbody>
    </table>
);
}
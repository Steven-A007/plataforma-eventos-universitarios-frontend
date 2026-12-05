export default function FormField({ etiqueta, tipo = "text", error }) {
return (
    <div style={{ marginBottom: "12px" }}>
    <label style={{ display: "block", marginBottom: "4px" }}>{etiqueta}</label>
    <input
        type={tipo}
        style={{ padding: "6px", width: "100%", boxSizing: "border-box" }}
    />
    {error && <p style={{ color: "red", margin: "4px 0 0" }}>{error}</p>}
    </div>
);
}
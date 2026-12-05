export default function Button({ texto, onClick }) {
return (
    <button
        onClick={onClick}
        style={{
        padding: "8px 16px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
    }}
    >
        {texto}
    </button>
);
}
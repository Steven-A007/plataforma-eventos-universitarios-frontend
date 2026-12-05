// Botón reutilizable con los estilos base de la clase .btn (index.css).
export default function Button({ texto, type = "button", className, ...props }) {
    return (
        <button
            type={type}
            className={className ? `btn ${className}` : "btn"}
            {...props}
        >
            {texto}
        </button>
    );
}

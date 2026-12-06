export default function FormField({ etiqueta, tipo = "text", error, id, ...props }) {
    const inputId =
        id ??
        props.name ??
        `campo-${String(etiqueta ?? "input")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <div className="form-field">
            <label htmlFor={inputId}>{etiqueta}</label>
            <input
                id={inputId}
                type={tipo}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${inputId}-error` : undefined}
                {...props}
            />
            {error && (
                <p className="form-error" id={`${inputId}-error`}>
                    {error}
                </p>
            )}
        </div>
    );
}

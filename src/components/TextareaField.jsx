export default function TextareaField({ etiqueta, error, id, ...props }) {
    const textareaId =
        id ??
        props.name ??
        `campo-${String(etiqueta ?? "textarea")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <div className="form-field">
            <label htmlFor={textareaId}>{etiqueta}</label>
            <textarea
                id={textareaId}
                rows={4}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${textareaId}-error` : undefined}
                {...props}
            />
            {error && (
                <p className="form-error" id={`${textareaId}-error`}>
                    {error}
                </p>
            )}
        </div>
    );
}

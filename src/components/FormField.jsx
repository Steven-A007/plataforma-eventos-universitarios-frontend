import { useState } from "react";

export default function FormField({ etiqueta, tipo = "text", error, id, ...props }) {
    const [visible, setVisible] = useState(false);
    const inputId =
        id ??
        props.name ??
        `campo-${String(etiqueta ?? "input")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <div className="form-field">
            <label htmlFor={inputId}>{etiqueta}</label>
            <div className={tipo === "password" ? "campo-clave" : undefined}>
            <input
                id={inputId}
                type={tipo === "password" && visible ? "text" : tipo}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${inputId}-error` : undefined}
                {...props}
            />
            {tipo === "password" && <button type="button" className="mostrar-clave" aria-pressed={visible} onClick={()=>setVisible(v=>!v)}>{visible ? "Ocultar" : "Mostrar"}</button>}
            </div>
            {error && (
                <p className="form-error" id={`${inputId}-error`}>
                    {error}
                </p>
            )}
        </div>
    );
}

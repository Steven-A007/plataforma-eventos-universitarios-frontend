import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { rutaPorRol } from "../services/authService";

export default function Registro() {
    const { registro } = useAuth();
    const navigate = useNavigate();
    const [datos, setDatos] = useState({ nombre: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    function cambiar(evento) {
        const { name, value } = evento.target;
        setDatos((actual) => ({ ...actual, [name]: value }));
    }

    async function enviar(evento) {
        evento.preventDefault();
        setError("");
        setEnviando(true);

        try {
            const usuario = await registro(datos);
            navigate(rutaPorRol(usuario?.rol), { replace: true });
        } catch (fallo) {
            setError(fallo.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <section className="auth">
            <h1>Crear cuenta</h1>

            <form onSubmit={enviar} noValidate>
                <FormField
                    etiqueta="Nombre"
                    name="nombre"
                    value={datos.nombre}
                    onChange={cambiar}
                    autoComplete="name"
                    required
                />
                <FormField
                    etiqueta="Correo"
                    tipo="email"
                    name="email"
                    value={datos.email}
                    onChange={cambiar}
                    autoComplete="email"
                    required
                />
                <FormField
                    etiqueta="Contraseña"
                    tipo="password"
                    name="password"
                    value={datos.password}
                    onChange={cambiar}
                    autoComplete="new-password"
                    minLength={6}
                    required
                />

                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}

                <Button
                    texto={enviando ? "Creando cuenta..." : "Crear cuenta"}
                    type="submit"
                    disabled={enviando}
                />
            </form>

            <p className="auth-switch">
                ¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link>
            </p>
        </section>
    );
}

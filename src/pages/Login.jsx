import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import Button from "../components/Button";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { rutaPorRol } from "../services/authService";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [datos, setDatos] = useState({ email: "", password: "" });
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
            const usuario = await login(datos);
            const destino = location.state?.from?.pathname;
            navigate(destino && destino !== "/eventos" ? destino : rutaPorRol(usuario?.rol), { replace: true });
        } catch (fallo) {
            setError(fallo.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <section className="auth">
            <h1>Iniciar sesión</h1>

            {location.state?.mensaje && (
                <p className="aviso-info" role="status">
                    {location.state.mensaje}
                </p>
            )}

            <form onSubmit={enviar} noValidate>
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
                    autoComplete="current-password"
                    required
                />

                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}

                <Button
                    texto={enviando ? "Ingresando..." : "Ingresar"}
                    type="submit"
                    disabled={enviando}
                />
            </form>

            <p className="auth-switch">
                ¿No tenés cuenta? <Link to="/registro">Crear cuenta</Link>
            </p>
        </section>
    );
}

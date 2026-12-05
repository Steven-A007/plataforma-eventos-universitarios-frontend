import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";

export default function Perfil() {
    const { usuario, logout } = useAuth();

    return (
        <section>
            <h1>Mi perfil</h1>
            <p>
                <strong>Nombre:</strong> {usuario.nombre}
            </p>
            <p>
                <strong>Rol:</strong> {usuario.rol}
            </p>
            <Button texto="Cerrar sesión" onClick={logout} />
        </section>
    );
}

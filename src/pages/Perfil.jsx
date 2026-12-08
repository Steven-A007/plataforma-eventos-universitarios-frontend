import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { editarPerfil, cambiarClave } from "../services/authService";
import FormField from "../components/FormField";
export default function Perfil() {
    const { usuario, actualizarUsuario } = useAuth();
    const [datos,setDatos] = useState({nombre:usuario.nombre,carrera:usuario.carrera || ""});
    const [clave,setClave] = useState({actual:"",nueva:"",confirmar:""});
    const [mensaje,setMensaje] = useState("");
    const [error,setError] = useState("");
    const [ocupado,setOcupado] = useState(false);
    const cambiar = e => setDatos(d=>({...d,[e.target.name]:e.target.value}));
    const cambiarCampoClave = e => setClave(d=>({...d,[e.target.name]:e.target.value}));
    async function guardar(e) {
        e.preventDefault(); setError(""); setMensaje(""); setOcupado(true);
        try { const r = await editarPerfil(datos); actualizarUsuario(r.usuario); setMensaje("Perfil actualizado"); }
        catch(e) {setError(e.message);} finally {setOcupado(false);}
    }
    async function guardarClave(e) {
        e.preventDefault(); setError(""); setMensaje("");
        if(clave.nueva !== clave.confirmar) {setError("Las contraseñas no coinciden");return;}
        setOcupado(true);
        try {await cambiarClave({actual:clave.actual,nueva:clave.nueva});setClave({actual:"",nueva:"",confirmar:""});setMensaje("Contraseña actualizada");}
        catch(e) {setError(e.message);} finally {setOcupado(false);}
    }
    return <section className="auth"><h1>Mi perfil</h1><p>{usuario.correo} · {usuario.rol}</p>
      {mensaje && <p className="form-success" role="status">{mensaje}</p>}{error && <p className="form-error" role="alert">{error}</p>}
      <form onSubmit={guardar}><FormField etiqueta="Nombre" name="nombre" value={datos.nombre} onChange={cambiar} maxLength={100} required/><FormField etiqueta="Carrera" name="carrera" value={datos.carrera} onChange={cambiar} maxLength={100} required={usuario.rol === "estudiante"}/><button className="btn" disabled={ocupado}>Guardar perfil</button></form>
      <hr/><h2>Cambiar contraseña</h2><form onSubmit={guardarClave}><FormField etiqueta="Contraseña actual" tipo="password" name="actual" value={clave.actual} onChange={cambiarCampoClave} autoComplete="current-password" required/><FormField etiqueta="Nueva contraseña" tipo="password" name="nueva" value={clave.nueva} onChange={cambiarCampoClave} autoComplete="new-password" minLength={6} required/><FormField etiqueta="Confirmar nueva contraseña" tipo="password" name="confirmar" value={clave.confirmar} onChange={cambiarCampoClave} autoComplete="new-password" required/><button className="btn" disabled={ocupado}>Cambiar contraseña</button></form>
      <p className="auth-switch">El correo y rol no se pueden modificar desde el perfil.</p></section>;
}

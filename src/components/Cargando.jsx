// Indicador de carga accesible: spinner + texto, anunciado a lectores de pantalla (role="status").
export default function Cargando({ texto = "Cargando..." }) {
    return (
        <p className="cargando" role="status">
            <span className="cargando-spinner" aria-hidden="true" />
            {texto}
        </p>
    );
}

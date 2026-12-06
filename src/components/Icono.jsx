export default function Icono({ nombre, className = '' }) {
  return (
    <span
      className={`icono icono-${nombre} ${className}`.trim()}
      aria-hidden="true"
    />
  )
}

import { Link } from "./link";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <h1 className="not-found-title">404</h1>
      <h2>Página no encontrada</h2>
      <p>Lo sentimos, la página que buscas no existe o fue movida.</p>
      <Link to="/" className="not-found-button">
        Volver al inicio
      </Link>
    </div>
  )
}

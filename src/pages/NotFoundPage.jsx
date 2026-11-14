import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page-width content-page not-found">
      <p className="eyebrow">UNCHARTED TERRITORY</p>
      <h1 className="page-title">This page is off the map.</h1>
      <Link className="button button-primary" to="/">
        Return home
      </Link>
    </section>
  )
}

export default NotFoundPage

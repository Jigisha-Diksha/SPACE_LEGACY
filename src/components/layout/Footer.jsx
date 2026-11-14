import { ArrowUpRight, Orbit } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link aria-label="SPACE LEGACY home" className="footer-brand" to="/">
          <Orbit aria-hidden="true" size={17} strokeWidth={1.6} />
          <span>SPACE LEGACY</span>
        </Link>
        <p className="footer-tagline">
          Every machine has a story. Every mission leaves a legacy.
        </p>
        <p className="footer-disclaimer">
          An independent educational project. Not affiliated with or endorsed by NASA.
        </p>
        <Link className="footer-evidence-link" to="/evidence">
          About our sources <ArrowUpRight aria-hidden="true" size={14} />
        </Link>
      </div>
    </footer>
  )
}

export default Footer

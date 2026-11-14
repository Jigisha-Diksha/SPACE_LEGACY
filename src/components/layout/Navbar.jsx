import { Orbit, Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/explore', label: 'Explore' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/discovery-room', label: 'Discovery Room' },
  { to: '/evidence', label: 'Evidence' },
  { to: '/about', label: 'About' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
      menuToggleRef.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="navbar-inner">
        <Link aria-label="SPACE LEGACY home" className="brand" to="/" onClick={closeMenu}>
          <span aria-hidden="true" className="brand-mark">
            <Orbit size={19} strokeWidth={1.6} />
          </span>
          <span className="brand-name">SPACE LEGACY</span>
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          ref={menuToggleRef}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
        >
          {links.map(({ to, label }) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              key={to}
              onClick={closeMenu}
              to={to}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar

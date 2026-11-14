import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

const pageTitles = {
  '/': 'Home',
  '/about': 'About the Project',
  '/discovery-room': 'Discovery Room',
  '/evidence': 'Evidence Explorer',
  '/explore': 'Explore the Collection',
  '/timeline': 'Mission Timeline',
}

function SiteLayout() {
  const { pathname } = useLocation()
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const isArtifactRoute = /^\/artifacts\/[^/]+$/.test(normalizedPath)
  const mainLabel =
    pageTitles[normalizedPath] ?? (isArtifactRoute ? 'Artifact exhibit' : 'Page Not Found')
  const mainRef = useRef(null)
  const previousPathRef = useRef(pathname)

  useEffect(() => {
    if (!isArtifactRoute) {
      const pageTitle = pageTitles[normalizedPath] ?? 'Page Not Found'
      document.title = `${pageTitle} | SPACE LEGACY`
    }

    if (previousPathRef.current !== pathname) {
      mainRef.current?.focus({ preventScroll: true })
    }

    previousPathRef.current = pathname
  }, [isArtifactRoute, normalizedPath, pathname])

  return (
    <div className="site-root min-h-screen bg-void text-stardust">
      <Navbar />
      <main
        aria-label={mainLabel}
        className="site-main"
        ref={mainRef}
        tabIndex="-1"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default SiteLayout

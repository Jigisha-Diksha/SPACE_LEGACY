import { lazy, Suspense } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import SiteLayout from '../components/layout/SiteLayout.jsx'

const AboutPage = lazy(() => import('../pages/AboutPage.jsx'))
const ArtifactDetailPage = lazy(() => import('../pages/ArtifactDetailPage.jsx'))
const DiscoveryRoomPage = lazy(() => import('../pages/DiscoveryRoomPage.jsx'))
const EvidencePage = lazy(() => import('../pages/EvidencePage.jsx'))
const ExplorePage = lazy(() => import('../pages/ExplorePage.jsx'))
const HomePage = lazy(() => import('../pages/HomePage.jsx'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'))
const TimelinePage = lazy(() => import('../pages/TimelinePage.jsx'))

function RouteContent() {
  return (
    <Suspense
      fallback={
        <div className="page-width page-loading" role="status">
          Loading Space Legacy exhibit...
        </div>
      }
    >
      <Outlet />
    </Suspense>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route element={<RouteContent />}>
            <Route index element={<HomePage />} />
            <Route path="explore" element={<ExplorePage />} />
            <Route path="artifacts/:artifactId" element={<ArtifactDetailPage />} />
            <Route path="timeline" element={<TimelinePage />} />
            <Route path="discovery-room" element={<DiscoveryRoomPage />} />
            <Route path="evidence" element={<EvidencePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

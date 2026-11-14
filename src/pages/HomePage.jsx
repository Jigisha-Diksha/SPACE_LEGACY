import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Compass,
  History,
  Moon,
  Orbit,
  ScanSearch,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ArtifactCard from '../components/collection/ArtifactCard.jsx'
import claims from '../data/claims.json'
import {
  artifacts,
  getVerifiedNASAImage,
} from '../data/collection.js'
import sources from '../data/sources.json'

const museumLinks = [
  {
    to: '/explore',
    label: 'Explore artifacts',
    description: 'Browse the equipment and experiments in the collection.',
    icon: ScanSearch,
  },
  {
    to: '/timeline',
    label: 'Mission timeline',
    description: 'Follow dated events, with uncertainty kept visible.',
    icon: History,
  },
  {
    to: '/evidence',
    label: 'Evidence Explorer',
    description: 'Trace scientific claims to their supporting sources.',
    icon: BookOpenText,
  },
  {
    to: '/discovery-room',
    label: 'Discovery Room',
    description: 'Explore student-friendly guides linked to the evidence.',
    icon: Compass,
  },
]

const destinationDetails = {
  Moon: {
    description: 'Explore lunar experiments and surface equipment from Apollo missions.',
    icon: Moon,
  },
  Mars: {
    description: 'Meet the robotic explorers and follow their mission records.',
    icon: Orbit,
  },
}

function HomePage() {
  const prefersReducedMotion = useReducedMotion()
  const heroArtifact = artifacts.find((artifact) => getVerifiedNASAImage(artifact))
  const heroImage = heroArtifact ? getVerifiedNASAImage(heroArtifact) : null
  const heroSource = heroImage
    ? sources.find((source) => source.sourceId === heroImage.sourceId)
    : null
  const destinations = Object.keys(destinationDetails).map((destination) => ({
    destination,
    ...destinationDetails[destination],
    count: artifacts.filter((artifact) => artifact.destination === destination).length,
  }))

  return (
    <div className="home-page">
      <section aria-labelledby="home-title" className="home-hero page-width">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-copy"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="eyebrow hero-eyebrow">AN INDEPENDENT DIGITAL MUSEUM</p>
          <h1 id="home-title">
            SPACE
            <br />
            <span>LEGACY</span>
          </h1>
          <p className="home-tagline">
            Every Machine Has a Story.
            <br />
            Every Mission Leaves a Legacy.
          </p>
          <p className="hero-description">
            Explore selected NASA lunar and Martian equipment through its mission
            history, engineering, scientific evidence, and lasting legacy.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/explore">
              Explore Artifacts <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link className="button button-outline" to="/evidence">
              Discover the Science <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <p className="home-independence-note">
            An educational project · Not affiliated with or endorsed by NASA
          </p>
        </motion.div>

        {heroImage && heroSource ? (
          <figure className="hero-art home-hero-image">
            <img
              alt={heroImage.caption}
              decoding="async"
              fetchPriority="high"
              src={heroImage.url}
            />
            <div aria-hidden="true" className="home-hero-image-shade" />
            <figcaption className="home-hero-image-caption">
              <p className="eyebrow">FROM THE COLLECTION</p>
              <p>{heroImage.caption}</p>
              <a href={heroSource.url} rel="noreferrer" target="_blank">
                Image: {heroImage.attribution} · {heroSource.title}
                <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            </figcaption>
          </figure>
        ) : (
          <div
            aria-label="No verified NASA image is currently available for the collection"
            className="hero-art home-hero-image home-hero-image-fallback"
            role="img"
          >
            <Orbit aria-hidden="true" size={52} strokeWidth={1} />
            <span>EXHIBIT IMAGERY NOT AVAILABLE</span>
          </div>
        )}
        <div className="hero-footnote">
          <span>ENGINEERING · MISSION HISTORY · SCIENTIFIC EVIDENCE</span>
          <span>MOON · MARS</span>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="home-section page-width">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">START WITH THE HARDWARE</p>
            <h2 id="featured-title">Four exhibits. Two worlds.</h2>
          </div>
          <Link className="home-section-link" to="/explore">
            View the collection <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
        <p className="home-section-intro">
          Each exhibit connects equipment to the mission that carried it, the work
          it was designed to do, and what the evidence can—and cannot—tell us.
        </p>
        <div className="artifact-grid home-featured-grid">
          {artifacts.map((artifact, index) => (
            <ArtifactCard
              artifact={artifact}
              index={index}
              key={artifact.artifactId}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="worlds-title" className="home-worlds-section">
        <div className="page-width">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow">TWO DESTINATIONS</p>
              <h2 id="worlds-title">Choose a world to explore.</h2>
            </div>
          </div>
          <div className="home-world-grid">
            {destinations.map(({ destination, description, icon: Icon, count }) => (
              <Link
                className={`home-world-card home-world-${destination.toLowerCase()}`}
                key={destination}
                to={`/explore?destination=${encodeURIComponent(destination)}`}
              >
                <span aria-hidden="true" className="home-world-icon">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <span className="home-world-name">{destination}</span>
                <span className="home-world-description">{description}</span>
                <span className="home-world-meta">
                  {count} {count === 1 ? 'exhibit' : 'exhibits'} in this collection
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="home-world-arrow"
                  size={18}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="paths-title" className="home-section page-width">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">EXPLORE THE MUSEUM</p>
            <h2 id="paths-title">Follow the story your way.</h2>
          </div>
        </div>
        <div className="home-path-grid">
          {museumLinks.map(({ to, label, description, icon: Icon }) => (
            <Link className="home-path-card" key={to} to={to}>
              <span aria-hidden="true" className="home-path-icon">
                <Icon size={19} strokeWidth={1.6} />
              </span>
              <span className="home-path-title">{label}</span>
              <span className="home-path-description">{description}</span>
              <ArrowRight
                aria-hidden="true"
                className="home-path-arrow"
                size={16}
              />
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="evidence-title" className="home-evidence-section">
        <div className="page-width home-evidence-content">
          <div>
            <p className="eyebrow">FOLLOW THE EVIDENCE</p>
            <h2 id="evidence-title">Stories you can check.</h2>
            <p>
              Scientific claims connect to source records, with verification notes
              and uncertainty kept visible. A link is a path to evidence—not proof
              on its own.
            </p>
            <Link className="button button-outline" to="/evidence">
              Open Evidence Explorer <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div aria-label="Current evidence collection" className="home-evidence-counts" role="group">
            <div>
              <span>{claims.length}</span>
              <p>CLAIM RECORDS</p>
            </div>
            <div>
              <span>{sources.length}</span>
              <p>SOURCE RECORDS</p>
            </div>
            <p className="home-evidence-count-note">
              Counts reflect the current project data.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="home-closing page-width">
        <p className="eyebrow">THE MISSION CONTINUES IN THE RECORD</p>
        <h2 id="closing-title">
          The hardware tells one part of the story.
          <br />
          <span>The evidence helps us understand the rest.</span>
        </h2>
        <Link className="button button-primary" to="/explore">
          Explore the collection <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>
    </div>
  )
}

export default HomePage

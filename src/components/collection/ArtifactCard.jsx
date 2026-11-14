import { ArrowUpRight, Orbit } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  getArtifactDescription,
  getArtifactStatus,
  getMissionNames,
  getStatusLabel,
  getVerifiedNASAImage,
} from '../../data/collection.js'

function ArtifactCard({ artifact, index }) {
  const prefersReducedMotion = useReducedMotion()
  const image = getVerifiedNASAImage(artifact)
  const status = getArtifactStatus(artifact)
  const missions = getMissionNames(artifact)

  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="artifact-card"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      layout={!prefersReducedMotion}
      transition={{
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.18),
        duration: prefersReducedMotion ? 0 : 0.28,
      }}
    >
      <Link
        aria-label={`View ${artifact.commonName} artifact record`}
        className="artifact-card-link"
        to={`/artifacts/${encodeURIComponent(artifact.artifactId)}`}
      >
        <div className={`artifact-card-visual${image ? '' : ' is-placeholder'}`}>
          {image ? (
            <>
              <img alt={image.caption} loading="lazy" src={image.url} />
              <span className="image-credit">{image.attribution}</span>
            </>
          ) : (
            <div className="artifact-placeholder-art" aria-hidden="true">
              <span className="placeholder-grid" />
              <Orbit size={42} strokeWidth={1} />
              <span className="placeholder-destination">{artifact.destination}</span>
              <span className="placeholder-caption">NO VERIFIED IMAGE</span>
            </div>
          )}
          <span className="artifact-destination">{artifact.destination}</span>
        </div>

        <div className="artifact-card-content">
          <div className="artifact-card-heading">
            <div>
              <p className="artifact-official-name">{artifact.officialName}</p>
              <h2>{artifact.commonName}</h2>
            </div>
            <ArrowUpRight aria-hidden="true" className="artifact-card-arrow" size={18} />
          </div>

          <p className="artifact-card-description">{getArtifactDescription(artifact)}</p>

          <div className="artifact-card-meta">
            <div className="artifact-meta-row">
              <span className="artifact-meta-label">Mission</span>
              <span className="artifact-meta-value">
                {missions.length > 0 ? missions.join(' · ') : 'Not specified'}
              </span>
            </div>
            <div className="artifact-meta-row">
              <span className="artifact-meta-label">Category</span>
              <span className="artifact-meta-value">{artifact.artifactType}</span>
            </div>
          </div>

          <div className="artifact-card-footer">
            <span className={`artifact-status status-${status}`}>
              <span aria-hidden="true" className="status-indicator" />
              {getStatusLabel(status)}
            </span>
            <span className="artifact-card-cta">Open record</span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export default ArtifactCard

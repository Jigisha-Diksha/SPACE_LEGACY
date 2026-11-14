import { ArrowUpRight } from 'lucide-react'
import { getSourceRetrievalLabel } from '../../data/artifactExhibit.js'

function SourceReference({ source, compact = false }) {
  if (!source) {
    return null
  }

  return (
    <a
      aria-label={`${source.title} — opens original source in a new tab`}
      className={`source-reference${compact ? ' is-compact' : ''}`}
      href={source.url}
      rel="noreferrer"
      target="_blank"
    >
      <span className="source-reference-main">
        <span className="source-reference-title">{source.title}</span>
        <ArrowUpRight aria-hidden="true" size={14} />
      </span>
      <span className="source-reference-meta">
        {source.organization} <span aria-hidden="true">·</span> {source.sourceType}
      </span>
      <span className={`source-retrieval source-retrieval-${source.retrievalStatus ?? 'unknown'}`}>
        {getSourceRetrievalLabel(source.retrievalStatus)}
      </span>
      {source.verificationNote && source.retrievalStatus === 'blocked' && (
        <span className="source-reference-note">{source.verificationNote}</span>
      )}
    </a>
  )
}

export default SourceReference

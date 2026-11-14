import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SourceReference from '../artifact/SourceReference.jsx'
import { getRelatedClaims } from '../../data/evidence.js'

function EvidenceDetailPanel({ claim }) {
  if (!claim) {
    return (
      <aside aria-label="Selected evidence" className="evidence-detail-panel is-empty">
        <p className="eyebrow">CLAIM DETAIL</p>
        <h2>Select a claim to inspect its evidence.</h2>
      </aside>
    )
  }

  const relatedClaims = getRelatedClaims(claim)
  const verificationLabel =
    claim.confidence === 'unverified'
      ? 'Unverified record'
      : `Recorded confidence: ${claim.confidence}`

  return (
    <aside aria-labelledby="evidence-detail-title" className="evidence-detail-panel">
      <p className="eyebrow">SELECTED CLAIM · {claim.destination ?? 'DESTINATION NOT RECORDED'}</p>
      <h2 id="evidence-detail-title">Claim and evidence</h2>
      <p className="evidence-detail-claim">{claim.claimText}</p>

      <div className={`evidence-confidence${claim.confidence === 'unverified' ? ' is-unverified' : ''}`}>
        {verificationLabel}
      </div>

      <section aria-label="Verification note" className="evidence-verification">
        <h3>Recorded verification note</h3>
        <p>{claim.verificationNote || 'No verification note is recorded for this claim.'}</p>
      </section>

      <section aria-label="Supporting sources" className="evidence-detail-sources">
        <div className="evidence-section-heading">
          <h3>Supporting sources</h3>
          <span>{claim.sources.length}</span>
        </div>
        {claim.sources.length > 0 ? (
          <div className="evidence-source-list">
            {claim.sources.map((source) => (
              <div className="evidence-source-record" key={source.sourceId}>
                <SourceReference source={source} />
                {source.verificationNote && source.retrievalStatus !== 'blocked' && (
                  <p className="evidence-source-note">{source.verificationNote}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="evidence-missing-note">
            No source records are linked to this claim. The claim is shown as recorded,
            not as independently supported evidence.
          </p>
        )}
      </section>

      <p className="evidence-link-caveat">
        A working link or recorded retrieval state does not, by itself, establish that a
        claim is accurate. Review the source and its recorded verification note.
      </p>

      <section aria-label="Artifact and mission" className="evidence-artifact-context">
        <div className="evidence-section-heading">
          <h3>Artifact and mission</h3>
        </div>
        {claim.artifact ? (
          <>
            <p className="evidence-artifact-name">{claim.artifact.commonName}</p>
            <p className="evidence-mission-names">
              {claim.missions.length > 0
                ? claim.missions
                    .map((mission) => mission.commonName || mission.officialName)
                    .join(' · ')
                : 'No mission association is recorded.'}
            </p>
            <Link
              className="evidence-artifact-link"
              to={`/artifacts/${claim.artifact.artifactId}`}
            >
              Open artifact exhibit
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </>
        ) : (
          <p className="evidence-missing-note">
            No matching artifact record is available for this claim.
          </p>
        )}
      </section>

      {relatedClaims.length > 0 && (
        <section aria-label="Related claims for this artifact" className="evidence-related-claims">
          <div className="evidence-section-heading">
            <h3>Other claims for this artifact</h3>
            <span>{relatedClaims.length}</span>
          </div>
          <ul>
            {relatedClaims.map((relatedClaim) => (
              <li key={relatedClaim.claimId}>{relatedClaim.claimText}</li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  )
}

export default EvidenceDetailPanel

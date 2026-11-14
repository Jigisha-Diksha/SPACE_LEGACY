import SourceReference from './SourceReference.jsx'

function ArtifactDiscoveries({ discoveries, claims, sources }) {
  const claimsById = new Map(claims.map((claim) => [claim.claimId, claim]))
  const sourcesById = new Map(sources.map((source) => [source.sourceId, source]))
  const supportedDiscoveries = discoveries
    .map((discovery) => ({
      discovery,
      claim: claimsById.get(discovery.claimId),
    }))
    .filter(({ claim }) => claim)

  return (
    <div className="discovery-list">
      {supportedDiscoveries.length > 0 ? (
        supportedDiscoveries.map(({ discovery, claim }) => {
          const claimSources = claim.sourceIds
            .map((sourceId) => sourcesById.get(sourceId))
            .filter(Boolean)

          return (
            <article className="discovery-record" key={claim.claimId}>
              <div className="discovery-record-header">
                <span className="eyebrow">
                  {claim.confidence === 'unverified' ? 'CLAIM NEEDS VERIFICATION' : 'CLAIM-LINKED FINDING'}
                </span>
                <span className={`claim-confidence confidence-${claim.confidence}`}>
                  Confidence: {claim.confidence}
                </span>
              </div>
              <h3>
                {claim.confidence === 'unverified' ? 'Unverified: ' : ''}
                {discovery.summary}
              </h3>
              <details className="claim-evidence">
                <summary>Inspect claim and evidence</summary>
                <div className="claim-evidence-content">
                  <p className="claim-text">{claim.claimText}</p>
                  <p className="claim-verification-note">{claim.verificationNote}</p>
                  {claimSources.length > 0 && (
                    <div className="claim-source-list">
                      {claimSources.map((source) => (
                        <SourceReference key={source.sourceId} source={source} />
                      ))}
                    </div>
                  )}
                  {claimSources.length === 0 && (
                    <p className="exhibit-empty-note">
                      No source records are linked to this claim in the current data.
                    </p>
                  )}
                </div>
              </details>
            </article>
          )
        })
      ) : (
        <p className="exhibit-empty-note">
          No specific scientific discoveries are curated for this artifact in the current
          claim-linked data. No findings have been inferred from its instruments or mission.
        </p>
      )}
    </div>
  )
}

export default ArtifactDiscoveries

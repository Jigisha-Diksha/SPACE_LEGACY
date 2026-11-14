function ClaimCard({ claim, isSelected, onSelect }) {
  const missionNames = claim.missions.map(
    (mission) => mission.commonName || mission.officialName,
  )
  const sourceTitles = claim.sources.map((source) => source.title)

  return (
    <article className="evidence-claim-card">
      <button
        aria-pressed={isSelected}
        className={`evidence-claim-select${isSelected ? ' is-selected' : ''}`}
        id={`claim-${claim.claimId}`}
        onClick={() => onSelect(claim.claimId)}
        type="button"
      >
        <span className="evidence-claim-meta">
          <span>{claim.destination ?? 'Destination not recorded'}</span>
          <span className={claim.confidence === 'unverified' ? 'claim-confidence confidence-unverified' : 'claim-confidence'}>
            {claim.confidence === 'unverified' ? 'Unverified' : `Confidence: ${claim.confidence}`}
          </span>
        </span>
        <span className="evidence-claim-text">{claim.claimText}</span>
        <span className="evidence-claim-context">
          {claim.artifact?.commonName ?? claim.artifactId}
          {missionNames.length > 0 && ` · ${missionNames.join(' · ')}`}
        </span>
        <span className="evidence-claim-source-summary">
          {sourceTitles.length > 0
            ? `${sourceTitles.length} ${sourceTitles.length === 1 ? 'source' : 'sources'}: ${sourceTitles.join('; ')}`
            : 'No supporting sources linked'}
        </span>
      </button>
    </article>
  )
}

export default ClaimCard

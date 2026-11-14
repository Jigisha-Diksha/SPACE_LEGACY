import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Database } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import PageIntro from '../components/ui/PageIntro.jsx'
import ClaimCard from '../components/evidence/ClaimCard.jsx'
import EvidenceDetailPanel from '../components/evidence/EvidenceDetailPanel.jsx'
import EvidenceFilters from '../components/evidence/EvidenceFilters.jsx'
import {
  artifacts,
  evidenceClaims,
  filterEvidenceClaims,
  getEvidenceOptions,
  groupEvidenceClaims,
  sources,
} from '../data/evidence.js'

const initialFilters = {
  query: '',
  destination: 'all',
  artifactId: 'all',
  confidence: 'all',
}

const nssdcCatalogSource = sources.find(
  (source) => source.catalogIdentifier === 'NSSDC 74-15d',
)

function EvidencePage() {
  const location = useLocation()
  const [filters, setFilters] = useState(initialFilters)
  const [selectedClaimId, setSelectedClaimId] = useState(() => {
    const claimId = window.location.hash.startsWith('#claim-')
      ? window.location.hash.slice('#claim-'.length)
      : ''

    return evidenceClaims.some((claim) => claim.claimId === claimId)
      ? claimId
      : evidenceClaims[0]?.claimId ?? null
  })
  const options = useMemo(() => getEvidenceOptions(evidenceClaims), [])
  const visibleClaims = useMemo(
    () => filterEvidenceClaims(evidenceClaims, filters),
    [filters],
  )
  const groups = useMemo(() => groupEvidenceClaims(visibleClaims), [visibleClaims])
  const selectedClaim =
    visibleClaims.find((claim) => claim.claimId === selectedClaimId) ??
    visibleClaims[0] ??
    null
  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) => value !== initialFilters[key],
  )

  useEffect(() => {
    const claimId = location.hash.startsWith('#claim-')
      ? location.hash.slice('#claim-'.length)
      : ''

    if (!evidenceClaims.some((claim) => claim.claimId === claimId)) {
      return
    }

    const frameId = window.requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      document.getElementById(`claim-${claimId}`)?.scrollIntoView({
        block: 'center',
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [location.hash])

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  function resetFilters() {
    setFilters(initialFilters)
  }

  return (
    <div className="page-width content-page evidence-page">
      <PageIntro
        description="Follow scientific claims to their recorded sources. Inspect what each record supports, what remains unverified, and how the evidence connects to each exhibit."
        eyebrow="SOURCES & CITATIONS"
        title="Evidence Explorer"
      />

      <section aria-label="Evidence collection totals" className="evidence-overview">
        <div>
          <span className="evidence-overview-count">{evidenceClaims.length}</span>
          <span className="evidence-overview-label">CLAIMS IN THE ARCHIVE</span>
        </div>
        <div>
          <span className="evidence-overview-count">{sources.length}</span>
          <span className="evidence-overview-label">SOURCE RECORDS</span>
        </div>
        <p>
          Claims are grouped by their linked artifact and destination. The filters use
          only values present in the records.
        </p>
      </section>

      <aside aria-labelledby="nssdc-checkpoint-title" className="nssdc-checkpoint">
        <span aria-hidden="true" className="nssdc-checkpoint-icon">
          <Database size={17} />
        </span>
        <div>
          <p className="eyebrow">HISTORICAL CATALOG STATUS</p>
          <h2 id="nssdc-checkpoint-title">NSSDC entries are recorded, not independently verified</h2>
          <p>
            Historical identifiers supplied for NSSDC 74-15d are attached to Apollo 11/EASEP,
            its laser-ranging experiment, and the Apollo 12–17 ALSEP packages. The catalog PDF
            could not be retrieved, so its entries and exact page references are not independently
            verified. These identifiers do not establish current instrument operation. Catalog
            records for Spirit and Opportunity remain research candidates.
          </p>
          {nssdcCatalogSource && (
            <a
              className="nssdc-checkpoint-link"
              href={nssdcCatalogSource.url}
              rel="noreferrer"
              target="_blank"
            >
              Open historical catalog source
              <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          )}
        </div>
      </aside>

      <EvidenceFilters
        filters={filters}
        hasActiveFilters={hasActiveFilters}
        onChange={updateFilter}
        onReset={resetFilters}
        options={options}
      />

      <div className="evidence-results-heading">
        <p role="status">
          {visibleClaims.length} {visibleClaims.length === 1 ? 'claim' : 'claims'} shown
        </p>
        <span className="collection-results-rule" />
        <p className="collection-results-note">
          {artifacts.length} EXHIBITS · {sources.length} SOURCE RECORDS
        </p>
      </div>

      {visibleClaims.length > 0 ? (
        <div className="evidence-workspace">
          <div
            aria-label="Claims grouped by artifact and destination"
            className="evidence-claim-groups"
            role="group"
          >
            {groups.map((group) => (
              <section
                aria-label={`${group.destination ?? 'Unspecified destination'} claims for ${group.artifact?.commonName ?? group.artifactId}`}
                className="evidence-claim-group"
                key={`${group.destination}:${group.artifactId}`}
              >
                <header className="evidence-group-heading">
                  <p className="eyebrow">{group.destination ?? 'DESTINATION NOT RECORDED'}</p>
                  <h2>{group.artifact?.commonName ?? group.artifactId}</h2>
                  <span>{group.claims.length} {group.claims.length === 1 ? 'claim' : 'claims'}</span>
                </header>
                <div className="evidence-claim-list">
                  {group.claims.map((claim) => (
                    <ClaimCard
                      claim={claim}
                      isSelected={selectedClaim?.claimId === claim.claimId}
                      key={claim.claimId}
                      onSelect={setSelectedClaimId}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <EvidenceDetailPanel claim={selectedClaim} />
          <p className="visually-hidden" role="status">
            {selectedClaim
              ? `Selected claim for ${selectedClaim.artifact?.commonName ?? selectedClaim.artifactId}: ${selectedClaim.claimText} ${selectedClaim.confidence === 'unverified' ? 'Unverified.' : `Recorded confidence: ${selectedClaim.confidence}.`} ${selectedClaim.sources.length} supporting ${selectedClaim.sources.length === 1 ? 'source' : 'sources'}.`
              : 'No claim is selected.'}
          </p>
        </div>
      ) : (
        <div className="empty-results evidence-empty-results">
          <span aria-hidden="true" className="empty-results-mark">
            <Database size={22} strokeWidth={1.3} />
          </span>
          <p className="eyebrow">NO CLAIMS MATCH</p>
          <h2>No evidence records in this view.</h2>
          <p>Try another search or clear the filters to see the full evidence collection.</p>
          <button className="button button-outline" onClick={resetFilters} type="button">
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

export default EvidencePage

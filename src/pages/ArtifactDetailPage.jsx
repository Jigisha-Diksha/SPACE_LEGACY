import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, Orbit } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ArtifactDiscoveries from '../components/artifact/ArtifactDiscoveries.jsx'
import ArtifactTimeline from '../components/artifact/ArtifactTimeline.jsx'
import SourceReference from '../components/artifact/SourceReference.jsx'
import PageIntro from '../components/ui/PageIntro.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import {
  artifacts,
  claimsById,
  formatExhibitDate,
  getArtifactExhibit,
  getVerificationLabel,
  sourcesById,
} from '../data/artifactExhibit.js'
import {
  getArtifactStatus,
  getMissionNames,
  getStatusLabel,
  getVerifiedNASAImage,
} from '../data/collection.js'

function getDateNote(artifact, field) {
  return artifact.dateNotes?.find((note) => note.field === field)
}

function ExhibitSourceLinks({ sourceIds }) {
  const sources = sourceIds
    .map((sourceId) => sourcesById.get(sourceId))
    .filter(Boolean)

  if (sources.length === 0) {
    return null
  }

  return (
    <div aria-label="Related sources" className="exhibit-inline-sources" role="group">
      {sources.map((source) => (
        <SourceReference compact key={source.sourceId} source={source} />
      ))}
    </div>
  )
}

function DateFact({ artifact, field, label }) {
  const date = artifact.dates?.[field]
  const note = getDateNote(artifact, field)

  return (
    <div className="outcome-date-fact">
      <dt>{label}</dt>
      <dd>
        <span className="outcome-date-value">
          <span>{date ? formatExhibitDate(date) : 'Not recorded in reviewed data'}</span>
          <span
            className={`verification-label verification-${note?.verificationStatus ?? (date ? 'verified' : 'unknown')}`}
          >
            {note
              ? getVerificationLabel(note.verificationStatus)
              : date
                ? 'Recorded'
                : 'Unknown'}
          </span>
        </span>
        {note && note.verificationStatus !== 'verified' && (
          <span className="outcome-date-note">{note.note}</span>
        )}
        {note && <ExhibitSourceLinks sourceIds={note.sourceIds} />}
      </dd>
    </div>
  )
}

function RelatedExhibits({ artifact }) {
  const relatedArtifacts = artifacts.filter(
    (record) => record.artifactId !== artifact.artifactId && record.destination === artifact.destination,
  )

  if (relatedArtifacts.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="related-exhibits-title" className="exhibit-related section-block">
      <div className="exhibit-section-heading">
        <p className="eyebrow">CONTINUE EXPLORING</p>
        <h2 id="related-exhibits-title">Other records from {artifact.destination}</h2>
      </div>
      <div className="related-exhibit-grid">
        {relatedArtifacts.map((related) => {
          const merTwinClaim = claimsById.get('mer-twin-rovers')
          const isTwinRover =
            artifact.missionIds.some((id) => id.startsWith('mer-')) &&
            related.missionIds.some((id) => id.startsWith('mer-')) &&
            Boolean(merTwinClaim)
          const isApolloPackagePair =
            artifact.artifactId === 'apollo-11-lunar-laser-retroreflector' ||
            related.artifactId === 'apollo-11-lunar-laser-retroreflector'
          const relationshipClaim = isTwinRover
            ? merTwinClaim
            : isApolloPackagePair
              ? claimsById.get('apollo11-easep-is-distinct')
              : null
          const relationship = relationshipClaim?.claimText ||
            `Another artifact record for ${artifact.destination}.`

          return (
            <article className="related-exhibit-card" key={related.artifactId}>
              <p className="eyebrow">{related.artifactType}</p>
              <h3>{related.commonName}</h3>
              <p>{relationship}</p>
              {relationshipClaim && (
                <ExhibitSourceLinks sourceIds={relationshipClaim.sourceIds} />
              )}
              <Link
                aria-label={`View ${related.commonName} artifact record`}
                className="related-exhibit-link"
                to={`/artifacts/${encodeURIComponent(related.artifactId)}`}
              >
                View exhibit <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ArtifactDetailPage() {
  const { artifactId } = useParams()
  const exhibit = getArtifactExhibit(artifactId)

  useEffect(() => {
    const pageTitle = exhibit?.artifact.commonName ?? 'Page Not Found'
    document.title = `${pageTitle} | SPACE LEGACY`
  }, [exhibit?.artifact.commonName])

  if (!exhibit) {
    return <NotFoundPage />
  }

  const { artifact, claims, missions, sources, timeline } = exhibit
  const image = getVerifiedNASAImage(artifact)
  const status = getArtifactStatus(artifact)
  const missionNames = getMissionNames(artifact)
  const imageSource = image ? sources.find((source) => source.sourceId === image.sourceId) : null
  const orderedSources = [...sources].sort((left, right) => {
    if (left.sourceId.startsWith('nssdc-')) return -1
    if (right.sourceId.startsWith('nssdc-')) return 1
    return left.title.localeCompare(right.title)
  })
  const catalogReferences = [
    ...(artifact.nssdcCatalogReferences ?? []),
    ...missions
      .filter((mission) => mission.nssdcCatalogReference)
      .map((mission) => ({
        ...mission.nssdcCatalogReference,
        missionName: mission.commonName || mission.officialName,
      })),
  ]
  const catalogSourceIds = [...new Set(catalogReferences.map((reference) => reference.sourceId))]

  return (
    <div className="page-width content-page artifact-detail-page artifact-exhibit-page">
      <Link className="back-to-collection" to="/explore">
        <ArrowLeft aria-hidden="true" size={15} />
        Back to the collection
      </Link>

      <section aria-labelledby="exhibit-title" className="exhibit-hero">
        <div className="exhibit-hero-copy">
          <PageIntro
            description={artifact.officialName}
            eyebrow={`${artifact.destination.toUpperCase()} · DIGITAL EXHIBIT`}
            titleId="exhibit-title"
            title={artifact.commonName}
          />
          <p className="exhibit-lead">
            {artifact.missionObjective ||
              artifact.engineeringExplanation ||
              'This exhibit is being assembled from reviewed mission records and claim-linked sources.'}
          </p>
          <div className="exhibit-hero-facts">
            <div>
              <span className="eyebrow">DESTINATION</span>
              <span>{artifact.destination}</span>
            </div>
            <div>
              <span className="eyebrow">MISSION{missionNames.length === 1 ? '' : 'S'}</span>
              <span>{missionNames.length > 0 ? missionNames.join(' · ') : 'Not specified'}</span>
            </div>
            <div>
              <span className="eyebrow">ARTIFACT CATEGORY</span>
              <span>{artifact.artifactType}</span>
            </div>
            <div>
              <span className="eyebrow">CURRENT KNOWN STATUS</span>
              <span className={`artifact-status status-${status}`}>
                <span aria-hidden="true" className="status-indicator" />
                {getStatusLabel(status)}
              </span>
            </div>
          </div>
          <nav aria-label="Exhibit sections" className="exhibit-section-nav">
            <a href="#mission">Mission</a>
            <a href="#engineering">Engineering</a>
            <a href="#discoveries">Discoveries</a>
            <a href="#timeline">Timeline</a>
            <a href="#outcome">After the mission</a>
            <a href="#legacy">Legacy</a>
            <a href="#sources">Evidence</a>
          </nav>
        </div>

        {image ? (
          <figure className="exhibit-hero-image">
            <img alt={image.caption} src={image.url} />
            <figcaption>
              <span>{image.caption}</span>
              <span className="exhibit-image-credit">{image.attribution}</span>
              {imageSource && (
                <a
                  aria-label={`Open image source: ${imageSource.title}`}
                  href={imageSource.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  Image source <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              )}
            </figcaption>
          </figure>
        ) : (
          <div className="exhibit-hero-placeholder">
            <span className="exhibit-placeholder-orbit" />
            <Orbit aria-hidden="true" size={48} strokeWidth={1} />
            <p>NO VERIFIED NASA IMAGE</p>
            <span>Visual references are not inferred.</span>
          </div>
        )}
      </section>

      <section aria-labelledby="mission-title" className="section-block" id="mission">
        <div className="exhibit-section-heading">
          <p className="eyebrow">01 / THE MISSION</p>
          <h2 id="mission-title">Why it went</h2>
          <p>{artifact.missionObjective || 'A specific objective is not recorded for this artifact.'}</p>
        </div>
        <div className="mission-record-grid">
          {missions.length > 0 ? (
            missions.map((mission) => (
              <article className="mission-record-card" key={mission.missionId}>
                <div className="mission-record-topline">
                  <span>{mission.program}</span>
                  <span>{mission.destination}</span>
                </div>
                <h3>{mission.commonName}</h3>
                {mission.missionObjective && <p>{mission.missionObjective}</p>}
                <div className="mission-record-dates">
                  <span>
                    Landing: {mission.landingDate ? formatExhibitDate(mission.landingDate) : 'not recorded'}
                  </span>
                  <span>
                    Mission end:{' '}
                    {mission.missionEndingDate
                      ? formatExhibitDate(mission.missionEndingDate)
                      : 'not recorded'}
                  </span>
                </div>
                <ExhibitSourceLinks sourceIds={mission.sourceIds ?? []} />
              </article>
            ))
          ) : (
            <p className="exhibit-empty-note">No linked mission records are available.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="engineering-title" className="section-block" id="engineering">
        <div className="exhibit-section-heading">
          <p className="eyebrow">02 / ENGINEERING</p>
          <h2 id="engineering-title">Built for another world</h2>
          <p>{artifact.engineeringExplanation || 'An engineering explanation is not available in the current record.'}</p>
        </div>
        {artifact.scientificInstrumentsOrComponents?.length > 0 ? (
          <>
            <div className="instrument-grid">
              {artifact.scientificInstrumentsOrComponents.map((component) => (
                <article className="instrument-card" key={component.name}>
                  <p className="eyebrow">COMPONENT / INSTRUMENT</p>
                  <h3>{component.name}</h3>
                  <p>{component.function}</p>
                  <ExhibitSourceLinks sourceIds={component.sourceIds ?? []} />
                </article>
              ))}
            </div>
            <p className="instrument-status-caveat">
              Component functions are described from the cited records. The data does not establish
              the present operating state of each individual instrument.
            </p>
          </>
        ) : (
          <p className="exhibit-empty-note">
            No artifact-specific instrument inventory is included in the reviewed data. Instrument
            details have not been inferred from another mission or rover.
          </p>
        )}
      </section>

      <section aria-labelledby="discoveries-title" className="section-block" id="discoveries">
        <div className="exhibit-section-heading">
          <p className="eyebrow">03 / SCIENCE</p>
          <h2 id="discoveries-title">Scientific discoveries</h2>
          <p>
            Findings shown here are limited to the artifact’s claim-linked scientific discovery
            records. Open each evidence panel to inspect the claim and its sources.
          </p>
        </div>
        <ArtifactDiscoveries
          claims={claims}
          discoveries={artifact.scientificDiscoveries ?? []}
          sources={sources}
        />
      </section>

      <section aria-labelledby="timeline-title" className="section-block" id="timeline">
        <div className="exhibit-section-heading">
          <p className="eyebrow">04 / MISSION HISTORY</p>
          <h2 id="timeline-title">Timeline</h2>
          <p>Events from the artifact and associated mission records, ordered by their recorded dates.</p>
        </div>
        <ArtifactTimeline events={timeline} />
      </section>

      <section
        aria-labelledby="outcome-title"
        className="section-block outcome-section"
        id="outcome"
      >
        <div className="exhibit-section-heading">
          <p className="eyebrow">05 / WHAT HAPPENED TO IT?</p>
          <h2 id="outcome-title">After the mission</h2>
        </div>
        <div className="outcome-grid">
          <div className="outcome-status-card">
            <p className="eyebrow">WHAT THE RECORD ESTABLISHES</p>
            <p className={`artifact-status status-${status}`}>
              <span aria-hidden="true" className="status-indicator" />
              {getStatusLabel(status)}
            </p>
            <p>{artifact.currentKnownStatus?.summary || 'The current status is not established in the reviewed data.'}</p>
            <p className="outcome-recorded-world">
              Recorded destination: <strong>{artifact.destination}</strong>. This is the documented
              destination, not a more precise current position.
            </p>
            {artifact.currentKnownStatus?.asOf && (
              <span className="outcome-as-of">
                Status reviewed as of {formatExhibitDate(artifact.currentKnownStatus.asOf)}
              </span>
            )}
          </div>
          <dl className="outcome-date-list">
            <DateFact artifact={artifact} field="lastCommunicationDate" label="Last communication" />
            <DateFact artifact={artifact} field="missionEndingDate" label="Mission ending" />
            <DateFact artifact={artifact} field="deploymentDate" label="Deployment" />
          </dl>
        </div>
        {artifact.dateNotes?.some((note) => note.verificationStatus !== 'verified') && (
          <details className="date-verification-details">
            <summary>Read unresolved date notes</summary>
            <ul>
              {artifact.dateNotes
                .filter((note) => note.verificationStatus !== 'verified')
                .map((note) => (
                  <li key={`${note.field}-${note.note}`}>
                    <span className={`verification-label verification-${note.verificationStatus}`}>
                      {getVerificationLabel(note.verificationStatus)}
                    </span>
                    <p>{note.note}</p>
                    <ExhibitSourceLinks sourceIds={note.sourceIds ?? []} />
                  </li>
                ))}
            </ul>
          </details>
        )}
      </section>

      <section aria-labelledby="legacy-title" className="section-block legacy-section" id="legacy">
        <div className="exhibit-section-heading">
          <p className="eyebrow">06 / LEGACY</p>
          <h2 id="legacy-title">What remains</h2>
        </div>
        <div className="legacy-grid">
          <article>
            <p className="eyebrow">HISTORICAL SIGNIFICANCE</p>
            <p>{artifact.historicalSignificance || 'No historical significance statement is recorded.'}</p>
          </article>
          <article>
            <p className="eyebrow">LASTING SCIENTIFIC LEGACY</p>
            <p>{artifact.lastingScientificLegacy || 'No legacy statement is recorded.'}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="sources-title" className="section-block sources-section" id="sources">
        <div className="exhibit-section-heading">
          <p className="eyebrow">07 / SOURCES AND EVIDENCE</p>
          <h2 id="sources-title">Follow the evidence</h2>
          <p>
            Source type and retrieval status are displayed as recorded. The current schema does not
            classify sources as primary or secondary, so no additional classification is inferred.
          </p>
        </div>
        <div className="exhibit-source-grid">
          {orderedSources.length > 0 ? (
            orderedSources.map((source) => (
              <SourceReference key={source.sourceId} source={source} />
            ))
          ) : (
            <p className="exhibit-empty-note">No source records are linked to this artifact yet.</p>
          )}
        </div>
        {artifact.nssdcReference?.note && (
          <p className="nssdc-reference-note">
            NSSDC reference: {artifact.nssdcReference.note}
            {artifact.nssdcReference.url &&
              artifact.nssdcReference.verificationStatus !== 'verified' && (
                <>
                  {' '}
                  <a
                    href={artifact.nssdcReference.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open the supplied URL <ArrowUpRight aria-hidden="true" size={13} />
                  </a>
                </>
              )}
          </p>
        )}
        {catalogReferences.length > 0 && (
          <div
              aria-label="Historical NSSDC catalog entries"
              className="nssdc-catalog-references"
              role="group"
          >
              <p className="eyebrow">HISTORICAL NSSDC 74-15d ENTRIES</p>
              <ul>
                {catalogReferences.map((reference) => (
                  <li key={`${reference.missionId ?? ''}-${reference.catalogIdentifier}`}>
                    <strong>{reference.entryTitle}</strong>
                    <code>{reference.catalogIdentifier}</code>
                    <span>
                      {reference.entityType === 'experiment'
                        ? 'Experiment identifier'
                        : 'Spacecraft/package identifier'}
                    </span>
                    {reference.parentIdentifier && (
                      <span>Parent package: {reference.parentIdentifier}</span>
                    )}
                    {reference.missionName && <span>Mission: {reference.missionName}</span>}
                  </li>
                ))}
              </ul>
              <p className="nssdc-catalog-caveat">
                These historical identifiers were supplied with the project brief. The catalog PDF
                could not be retrieved, so the entries and exact page references are not independently
                verified. Catalog identifiers do not indicate current instrument operation.
              </p>
              <ExhibitSourceLinks sourceIds={catalogSourceIds} />
          </div>
        )}
      </section>

      <RelatedExhibits artifact={artifact} />

      <div className="exhibit-return">
        <Link className="button button-outline" to="/explore">
          <ArrowLeft aria-hidden="true" size={15} />
          Return to Explore
        </Link>
      </div>
    </div>
  )
}

export default ArtifactDetailPage

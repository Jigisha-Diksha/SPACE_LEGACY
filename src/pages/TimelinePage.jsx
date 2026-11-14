import { ArrowLeft, ArrowUpRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SourceReference from '../components/artifact/SourceReference.jsx'
import PageIntro from '../components/ui/PageIntro.jsx'
import {
  formatExhibitDate,
  getVerificationLabel,
} from '../data/artifactExhibit.js'
import {
  timelineArtifacts,
  timelineDestinations,
  timelineEventTypes,
  timelineEvents,
  timelineMissions,
} from '../data/timeline.js'

const initialFilters = {
  artifactId: 'all',
  destination: 'all',
  eventType: 'all',
  missionId: 'all',
  query: '',
}

function TimelineEventDetail({ event, onClose }) {
  return (
    <section
      aria-labelledby="timeline-event-detail-title"
      className="timeline-event-detail"
      id="timeline-event-detail"
    >
      <div className="timeline-detail-heading">
        <div>
          <p className="eyebrow">EVENT DETAIL</p>
          <h2 id="timeline-event-detail-title">{event.eventType}</h2>
        </div>
        <button className="timeline-return" onClick={onClose} type="button">
          <ArrowLeft aria-hidden="true" size={14} />
          Return to full timeline
        </button>
      </div>
      <p className="timeline-detail-date">{formatExhibitDate(event.date)}</p>
      <p className="timeline-detail-description">{event.description}</p>
      {event.verificationStatus && (
        <span
          className={`verification-label verification-${event.verificationStatus}`}
        >
          {getVerificationLabel(event.verificationStatus)}
        </span>
      )}

      <div className="timeline-detail-missions">
        {event.missions.map((mission) => (
          <article key={mission.missionId}>
            <p className="control-kicker">MISSION RECORD</p>
            <h3>{mission.commonName || mission.officialName}</h3>
            {mission.missionObjective && <p>{mission.missionObjective}</p>}
          </article>
        ))}
      </div>

      <div className="timeline-detail-actions">
        <Link className="timeline-artifact-link" to={`/artifacts/${event.artifact.artifactId}`}>
          Explore {event.artifact.commonName}
          <ArrowUpRight aria-hidden="true" size={14} />
        </Link>
        <span>
          {event.destination} · {event.artifact.artifactType}
        </span>
      </div>

      {event.sources.length > 0 && (
        <div className="timeline-detail-sources">
          <p className="control-kicker">SUPPORTING SOURCES</p>
          <div>
            {event.sources.map((source) => (
              <SourceReference compact key={source.sourceId} source={source} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

function TimelinePage() {
  const [filters, setFilters] = useState(initialFilters)
  const [selectedEventId, setSelectedEventId] = useState(null)
  const selectedEventTriggerRef = useRef(null)

  const visibleEvents = useMemo(() => {
    const query = filters.query.trim().toLocaleLowerCase()

    return timelineEvents.filter((event) => {
      const matchesDestination =
        filters.destination === 'all' || event.destination === filters.destination
      const matchesMission =
        filters.missionId === 'all' ||
        event.missions.some((mission) => mission.missionId === filters.missionId)
      const matchesArtifact =
        filters.artifactId === 'all' ||
        event.artifact.artifactId === filters.artifactId
      const matchesType =
        filters.eventType === 'all' || event.eventType === filters.eventType
      const searchableText = [
        event.description,
        event.destination,
        event.eventType,
        event.artifact.commonName,
        event.artifact.officialName,
        ...event.missions.flatMap((mission) => [
          mission.commonName,
          mission.officialName,
          mission.program,
        ]),
      ]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase()
      const matchesQuery = !query || searchableText.includes(query)

      return (
        matchesDestination &&
        matchesMission &&
        matchesArtifact &&
        matchesType &&
        matchesQuery
      )
    })
  }, [filters])

  const selectedEvent =
    visibleEvents.find((event) => event.id === selectedEventId) ?? null
  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) => value !== initialFilters[key],
  )

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
    setSelectedEventId(null)
  }

  function resetFilters() {
    setFilters(initialFilters)
    setSelectedEventId(null)
  }

  function closeSelectedEvent() {
    selectedEventTriggerRef.current?.focus()
    setSelectedEventId(null)
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && selectedEvent) {
      event.preventDefault()
      closeSelectedEvent()
    }
  }

  return (
    <div
      className="page-width content-page timeline-page"
      id="timeline"
      onKeyDown={handleKeyDown}
    >
      <PageIntro
        description="Follow dated, source-linked moments in the Apollo lunar experiments and Mars rover missions. Dates retain the precision and verification status of their records."
        eyebrow="MISSIONS THROUGH TIME"
        title="The Space Legacy Timeline"
      />

      <section aria-label="Timeline collection summary" className="timeline-overview">
        <div>
          <span className="timeline-overview-count">{timelineEvents.length}</span>
          <span className="timeline-overview-label">dated events in this collection</span>
        </div>
        <p>
          A command-on date is not a deployment date. A last communication is not the same
          event as a mission termination.
        </p>
      </section>

      <section aria-label="Filter timeline events" className="global-timeline-controls">
        <div className="timeline-search">
          <Search aria-hidden="true" size={16} />
          <label className="visually-hidden" htmlFor="timeline-search">
            Search missions, artifacts, and event descriptions
          </label>
          <input
            autoComplete="off"
            id="timeline-search"
            onChange={(event) => updateFilter('query', event.target.value)}
            placeholder="Search missions, artifacts, events"
            type="search"
            value={filters.query}
          />
        </div>

        <div className="global-timeline-filter-heading">
          <SlidersHorizontal aria-hidden="true" size={15} />
          <span>Refine events</span>
        </div>
        <div className="global-timeline-filter-fields">
          <label className="filter-field" htmlFor="timeline-destination">
            <span>Destination</span>
            <select
              id="timeline-destination"
              onChange={(event) => updateFilter('destination', event.target.value)}
              value={filters.destination}
            >
              <option value="all">All destinations</option>
              {timelineDestinations.map((destination) => (
                <option key={destination} value={destination}>
                  {destination}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field" htmlFor="timeline-mission">
            <span>Mission</span>
            <select
              id="timeline-mission"
              onChange={(event) => updateFilter('missionId', event.target.value)}
              value={filters.missionId}
            >
              <option value="all">All missions</option>
              {timelineMissions.map((mission) => (
                <option key={mission.missionId} value={mission.missionId}>
                  {mission.commonName || mission.officialName}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field" htmlFor="timeline-artifact">
            <span>Artifact</span>
            <select
              id="timeline-artifact"
              onChange={(event) => updateFilter('artifactId', event.target.value)}
              value={filters.artifactId}
            >
              <option value="all">All artifacts</option>
              {timelineArtifacts.map((artifact) => (
                <option key={artifact.artifactId} value={artifact.artifactId}>
                  {artifact.commonName}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field" htmlFor="timeline-event-type">
            <span>Event type</span>
            <select
              id="timeline-event-type"
              onChange={(event) => updateFilter('eventType', event.target.value)}
              value={filters.eventType}
            >
              <option value="all">All event types</option>
              {timelineEventTypes.map((eventType) => (
                <option key={eventType} value={eventType}>
                  {eventType}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="timeline-result-count" role="status">
          Showing <strong>{visibleEvents.length}</strong> of {timelineEvents.length} dated
          events
        </div>
        <button
          className="reset-filters timeline-reset"
          disabled={!hasActiveFilters}
          onClick={resetFilters}
          type="button"
        >
          <RotateCcw aria-hidden="true" size={13} />
          Clear filters
        </button>
      </section>

      {visibleEvents.length === 0 ? (
        <div className="timeline-empty-state" role="status">
          <p className="eyebrow">NO MATCHING EVENTS</p>
          <h2>Nothing on this timeline matches those filters.</h2>
          <p>Try a different search or clear the filters to see all dated events.</p>
          <button className="timeline-empty-reset" onClick={resetFilters} type="button">
            <RotateCcw aria-hidden="true" size={14} />
            Show all events
          </button>
        </div>
      ) : (
        <ol aria-label="Chronological mission and artifact events" className="global-timeline">
          {visibleEvents.map((event) => (
            <li className="global-timeline-item" key={event.id}>
              <time className="global-timeline-date" dateTime={event.date}>
                {formatExhibitDate(event.date)}
              </time>
              <div className="global-timeline-entry">
                <span aria-hidden="true" className="global-timeline-marker" />
                <button
                  aria-controls={
                    selectedEvent?.id === event.id ? 'timeline-event-detail' : undefined
                  }
                  aria-expanded={selectedEvent?.id === event.id}
                  className={`global-timeline-event${selectedEvent?.id === event.id ? ' is-selected' : ''}`}
                  ref={selectedEventId === event.id ? selectedEventTriggerRef : undefined}
                  onClick={() =>
                    setSelectedEventId((current) =>
                      current === event.id ? null : event.id,
                    )
                  }
                  type="button"
                >
                  <span className="global-timeline-event-type">{event.eventType}</span>
                  <span className="global-timeline-event-title">
                    {event.missions.map((mission) => mission.commonName || mission.officialName).join(' · ')}
                  </span>
                  <span className="global-timeline-event-description">
                    {event.description}
                  </span>
                  <span className="global-timeline-event-meta">
                    <span>{event.destination}</span>
                    <span aria-hidden="true">·</span>
                    <span>{event.artifact.commonName}</span>
                    {event.verificationStatus && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`global-timeline-verification verification-${event.verificationStatus}`}
                        >
                          {getVerificationLabel(event.verificationStatus)}
                        </span>
                      </>
                    )}
                  </span>
                </button>
                {event.sources.length > 0 && (
                  <div
                    aria-label="Supporting sources"
                    className="global-timeline-sources"
                    role="group"
                  >
                    {event.sources.map((source) => (
                      <a
                        href={source.url}
                        key={source.sourceId}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {source.organization}
                        <span className="visually-hidden">: {source.title}</span>
                        <ArrowUpRight aria-hidden="true" size={12} />
                      </a>
                    ))}
                  </div>
                )}
                {selectedEvent?.id === event.id && (
                  <TimelineEventDetail
                    event={event}
                    onClose={closeSelectedEvent}
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      <p className="timeline-global-caveat">
        Only dated events in the current mission and artifact records are shown. Month-level
        dates remain month-level, unverified dates stay labeled, and undated records are not
        placed on the chronology.
      </p>
    </div>
  )
}

export default TimelinePage

import {
  formatExhibitDate,
  getTimelineEventType,
  getVerificationLabel,
  sourcesById,
} from '../../data/artifactExhibit.js'

function ArtifactTimeline({ events }) {
  if (events.length === 0) {
    return (
      <p className="exhibit-empty-note">
        No dated timeline events are available in the reviewed mission and artifact records.
      </p>
    )
  }

  return (
    <>
      <ol aria-label="Artifact mission timeline" className="exhibit-timeline">
        {events.map((event, index) => (
          <li
            className="exhibit-timeline-event"
            data-timeline-date={event.date ?? ''}
            key={`${event.date ?? 'undated'}-${event.event}-${index}`}
          >
            <div className="timeline-date-column">
              <time dateTime={event.date ?? undefined}>
                {formatExhibitDate(event.date)}
              </time>
              <span className="timeline-event-type">{getTimelineEventType(event.event)}</span>
            </div>
            <div className="timeline-event-body">
              <p>{event.event}</p>
              {event.missionNames?.length > 0 && (
                <p className="timeline-mission">
                  {event.missionNames.join(' · ')}
                </p>
              )}
              <span
                className={`verification-label verification-${event.verificationStatus ?? 'unknown'}`}
              >
                {getVerificationLabel(event.verificationStatus)}
              </span>
              {event.sourceIds?.length > 0 && (
                <div
                  aria-label="Timeline event sources"
                  className="timeline-source-links"
                  role="group"
                >
                  {event.sourceIds.map((sourceId) => {
                    const source = sourcesById.get(sourceId)

                    return source ? (
                      <a
                        href={source.url}
                        key={sourceId}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {source.organization} <span className="visually-hidden">: {source.title}</span>
                      </a>
                    ) : null
                  })}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="timeline-caveat">
        Dates keep the precision and verification status recorded in the source data. A month-only
        date is not expanded into a day, and a command-on date is not relabeled as deployment.
      </p>
    </>
  )
}

export default ArtifactTimeline

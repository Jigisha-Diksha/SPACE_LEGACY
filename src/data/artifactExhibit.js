import artifactRecords from './artifacts.json'
import claimRecords from './claims.json'
import missionRecords from './missions.json'
import sourceRecords from './sources.json'

export const artifacts = artifactRecords
export const claimsById = new Map(claimRecords.map((claim) => [claim.claimId, claim]))
export const sourcesById = new Map(sourceRecords.map((source) => [source.sourceId, source]))

const missionsById = new Map(missionRecords.map((mission) => [mission.missionId, mission]))

export function getArtifactExhibit(artifactId) {
  const artifact = artifactRecords.find((record) => record.artifactId === artifactId)

  if (!artifact) {
    return null
  }

  const associatedMissions = (artifact.missionIds ?? [])
    .map((missionId) => missionsById.get(missionId))
    .filter(Boolean)

  return {
    artifact,
    missions: associatedMissions,
    claims: (artifact.claimIds ?? [])
      .map((claimId) => claimsById.get(claimId))
      .filter((claim) => claim?.artifactId === artifact.artifactId),
    sources: (artifact.sourceIds ?? [])
      .map((sourceId) => sourcesById.get(sourceId))
      .filter(Boolean),
    timeline: getArtifactTimeline(artifact, associatedMissions),
  }
}

export function getArtifactTimeline(artifact, missions = []) {
  const timeline = (artifact.missionTimeline ?? []).map((event) => ({
    ...event,
    missionNames: [],
    sourceIds: [...(event.sourceIds ?? [])],
  }))
  const eventsByDate = new Map()

  timeline.forEach((event) => {
    if (event.date) {
      const eventsOnDate = eventsByDate.get(event.date) ?? []
      eventsOnDate.push(event)
      eventsByDate.set(event.date, eventsOnDate)
    }
  })

  missions.forEach((mission) => {
    const missionTimeline = mission.timeline ?? []

    missionTimeline.forEach((missionEvent) => {
      const eventsOnDate = missionEvent.date ? eventsByDate.get(missionEvent.date) : null
      const existingEvent = eventsOnDate?.[0]

      if (existingEvent) {
        existingEvent.missionNames = [
          ...new Set([...existingEvent.missionNames, mission.commonName || mission.officialName]),
        ]
        existingEvent.sourceIds = [
          ...new Set([...existingEvent.sourceIds, ...(missionEvent.sourceIds ?? [])]),
        ]
        return
      }

      const event = {
        ...missionEvent,
        missionNames: [mission.commonName || mission.officialName],
        sourceIds: [...(missionEvent.sourceIds ?? [])],
      }
      timeline.push(event)

      if (event.date) {
        eventsByDate.set(event.date, [event])
      }
    })
  })

  return timeline.sort((left, right) => {
    if (!left.date) return right.date ? 1 : 0
    if (!right.date) return -1
    return left.date.localeCompare(right.date)
  })
}

export function formatExhibitDate(value) {
  if (!value) {
    return 'Date not established'
  }

  const fullDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  const monthDate = /^(\d{4})-(\d{2})$/.exec(value)
  const yearDate = /^(\d{4})$/.exec(value)

  if (fullDate) {
    const [, year, month, day] = fullDate
    return new Intl.DateTimeFormat('en', {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
      year: 'numeric',
    }).format(new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))))
  }

  if (monthDate) {
    const [, year, month] = monthDate
    return new Intl.DateTimeFormat('en', {
      month: 'long',
      timeZone: 'UTC',
      year: 'numeric',
    }).format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)))
  }

  if (yearDate) {
    return yearDate[1]
  }

  return value
}

export function getTimelineEventType(event) {
  const text = event.toLocaleLowerCase()

  if (/last communication|final communication/.test(text)) return 'Last communication'
  if (/contact attempts|attempts to contact/.test(text)) return 'Contact attempts ended'
  if (
    /mission (wrapped up|ended)|declared .* mission ended|mission came to an end/.test(text)
  ) {
    return 'Mission termination'
  }
  if (/operations? (were )?terminated|terminated .* operations/.test(text)) {
    return 'Shutdown'
  }
  if (/commanded on/.test(text)) return 'Scientific operation'
  if (/\blanded\b/.test(text)) return 'Landing'
  if (/\blaunched\b/.test(text)) return 'Launch'
  if (/\bbeginning in\b/.test(text)) return 'Program context'
  if (/deployed|deployment/.test(text)) return 'Deployment'
  return 'Program context'
}

export function getVerificationLabel(status) {
  if (status === 'verified') return 'Verified'
  if (status === 'partially-verified') return 'Partially verified'
  if (status === 'unverified') return 'Unverified'
  return 'Verification not recorded'
}

export function getSourceRetrievalLabel(status) {
  if (status === 'retrieved') return 'Page reviewed'
  if (status === 'metadata-retrieved') return 'Metadata reviewed'
  if (status === 'blocked') return 'Could not retrieve'
  return 'Retrieval status not recorded'
}

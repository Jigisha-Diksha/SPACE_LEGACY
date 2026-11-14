import artifactRecords from './artifacts.json'
import missionRecords from './missions.json'
import sourceRecords from './sources.json'
import { getArtifactTimeline, getTimelineEventType } from './artifactExhibit.js'

const missionsById = new Map(
  missionRecords.map((mission) => [mission.missionId, mission]),
)
const missionsByName = new Map(
  missionRecords.map((mission) => [
    mission.commonName || mission.officialName,
    mission,
  ]),
)
const sourcesById = new Map(sourceRecords.map((source) => [source.sourceId, source]))

export const timelineEvents = artifactRecords
  .flatMap((artifact) => {
    const associatedMissions = (artifact.missionIds ?? [])
      .map((missionId) => missionsById.get(missionId))
      .filter(Boolean)

    return getArtifactTimeline(artifact, associatedMissions)
      .filter((event) => Boolean(event.date))
      .map((event, index) => {
        const eventMissions = (event.missionNames ?? [])
          .map((name) => missionsByName.get(name))
          .filter(Boolean)
        const missions = eventMissions.length > 0 ? eventMissions : associatedMissions

        return {
          id: `${artifact.artifactId}:${event.date}:${index}`,
          artifact,
          date: event.date,
          description: event.event,
          destination: artifact.destination,
          eventType: getTimelineEventType(event.event),
          missions,
          sourceIds: [...new Set(event.sourceIds ?? [])],
          sources: [...new Set(event.sourceIds ?? [])]
            .map((sourceId) => sourcesById.get(sourceId))
            .filter(Boolean),
          verificationStatus: event.verificationStatus,
        }
      })
  })
  .sort((left, right) => left.date.localeCompare(right.date))

export const timelineDestinations = [
  ...new Set(timelineEvents.map((event) => event.destination).filter(Boolean)),
]
export const timelineMissions = [
  ...new Map(
    timelineEvents
      .flatMap((event) => event.missions)
      .map((mission) => [mission.missionId, mission]),
  ).values(),
]
export const timelineArtifacts = [
  ...new Map(
    timelineEvents.map((event) => [event.artifact.artifactId, event.artifact]),
  ).values(),
]
export const timelineEventTypes = [
  ...new Set(timelineEvents.map((event) => event.eventType)),
]

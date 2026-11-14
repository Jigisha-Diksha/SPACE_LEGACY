import artifactRecords from './artifacts.json'
import missionRecords from './missions.json'
import sourceRecords from './sources.json'

export const artifacts = artifactRecords
export const missions = missionRecords

const missionById = new Map(missions.map((mission) => [mission.missionId, mission]))
const sourceById = new Map(sourceRecords.map((source) => [source.sourceId, source]))

export const statusLabels = {
  operational: 'Operational',
  inactive: 'Inactive',
  'mission-ended': 'Mission ended',
  unknown: 'Unknown / unverified',
}

export function getArtifactStatus(artifact) {
  return artifact.currentKnownStatus?.value ?? 'unknown'
}

export function getStatusLabel(status) {
  return statusLabels[status] ?? statusLabels.unknown
}

export function getMissionNames(artifact) {
  return (artifact.missionIds ?? [])
    .map((missionId) => missionById.get(missionId))
    .filter(Boolean)
    .map((mission) => mission.commonName || mission.officialName)
}

export function getArtifactDescription(artifact) {
  return (
    artifact.engineeringExplanation ||
    artifact.missionObjective ||
    artifact.historicalSignificance ||
    artifact.lastingScientificLegacy ||
    ''
  )
}

export function getVerifiedNASAImage(artifact) {
  return (artifact.nasaImageReferences ?? []).find((image) => {
    const source = sourceById.get(image.sourceId)

    return (
      source?.retrievalStatus === 'retrieved' &&
      source.organization?.startsWith('NASA') &&
      image.url &&
      image.attribution
    )
  })
}

function getSearchText(artifact) {
  const missionNames = getMissionNames(artifact)
  const components = (artifact.scientificInstrumentsOrComponents ?? [])
    .flatMap((component) => [component.name, component.function])
    .join(' ')
  const discoveries = (artifact.scientificDiscoveries ?? [])
    .map((discovery) => discovery.summary)
    .join(' ')

  return [
    artifact.officialName,
    artifact.commonName,
    artifact.destination,
    artifact.artifactType,
    artifact.missionObjective,
    artifact.engineeringExplanation,
    artifact.historicalSignificance,
    artifact.lastingScientificLegacy,
    artifact.currentKnownStatus?.summary,
    ...missionNames,
    components,
    discoveries,
  ]
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase()
}

export function filterArtifacts(records, filters) {
  const queryTerms = filters.query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  return records.filter((artifact) => {
    const matchesDestination =
      filters.destination === 'all' || artifact.destination === filters.destination
    const matchesCategory =
      filters.category === 'all' || artifact.artifactType === filters.category
    const matchesStatus =
      filters.status === 'all' || getArtifactStatus(artifact) === filters.status
    const searchText = queryTerms.length > 0 ? getSearchText(artifact) : ''
    const matchesQuery = queryTerms.every((term) => searchText.includes(term))

    return matchesDestination && matchesCategory && matchesStatus && matchesQuery
  })
}

export function getCollectionOptions(records) {
  const uniqueValues = (values) => [...new Set(values.filter(Boolean))]

  return {
    destinations: uniqueValues(records.map((artifact) => artifact.destination)),
    categories: uniqueValues(records.map((artifact) => artifact.artifactType)),
    statuses: uniqueValues(records.map(getArtifactStatus)),
  }
}

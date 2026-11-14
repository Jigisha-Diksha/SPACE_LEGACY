import { artifacts, evidenceClaims } from './evidence.js'

const claimsById = new Map(
  evidenceClaims.map((claim) => [claim.claimId, claim]),
)
const artifactsById = new Map(
  artifacts.map((artifact) => [artifact.artifactId, artifact]),
)

const moduleRecords = [
  {
    moduleId: 'lunar-laser-ranging',
    title: 'How can a mirror help measure the Moon?',
    destination: 'Moon',
    summary: 'Explore how a passive reflector supports lunar laser ranging.',
    guide:
      "In plain language, the reflectors send incoming light back toward where it came from. Scientists time the light's journey between Earth and the Moon. The linked claim records explain this method and what NASA says the measurements support.",
    reflectionPrompt:
      'What can timing a returning laser pulse tell researchers that simply seeing a reflector cannot?',
    artifactIds: ['apollo-11-lunar-laser-retroreflector'],
    claimIds: [
      'lrr-easep-membership',
      'lrr-laser-ranging-method',
      'lrr-laser-ranging-results',
      'lrr-research-reported-in-2020',
    ],
  },
  {
    moduleId: 'lunar-experiment-arrays',
    title: 'What did ALSEP measure?',
    destination: 'Moon',
    summary: 'Compare the automated lunar experiment arrays and selected instrument purposes.',
    guide:
      'ALSEP connected automated instruments at Apollo 12, 14, 15, 16, and 17 sites to Earth by transmitting their measurements. Open the claim notes to compare documented instrument purposes. Command-on milestones are not exact equipment-placement times.',
    reflectionPrompt:
      'Why might scientists use several instruments to study different parts of the lunar environment?',
    artifactIds: ['apollo-lunar-surface-experiments-package'],
    claimIds: [
      'alsep-instruments-transmitted-data',
      'alsep-psep-science-objective',
      'alsep-lsm-magnetic-field-objective',
      'alsep-sws-solar-particle-objective',
      'alsep-side-ccge-ion-objective',
      'alsep-component-assignments',
      'apollo11-easep-is-distinct',
    ],
  },
  {
    moduleId: 'mars-rover-missions',
    title: 'How did Spirit and Opportunity explore Mars?',
    destination: 'Mars',
    summary: "Compare the twin rovers' goal and their different mission-ending histories.",
    guide:
      "NASA describes Spirit and Opportunity as twin rovers sent to investigate Mars' climate and water history. Compare their communication and mission-ending records. Spirit's last-communication month and the exact date NASA ended contact attempts remain unverified.",
    reflectionPrompt:
      "Why should a rover's last communication and its mission-ending announcement be treated as different events?",
    artifactIds: [
      'mars-exploration-rover-spirit',
      'mars-exploration-rover-opportunity',
    ],
    claimIds: [
      'spirit-primary-objective',
      'spirit-twin-rovers',
      'spirit-last-communication-month',
      'spirit-mission-ended-may-2011',
      'spirit-contact-attempts-ended-exact-date',
      'opportunity-last-communication',
      'opportunity-mission-ended',
    ],
  },
  {
    moduleId: 'equipment-and-evidence',
    title: 'What remains useful after operations end?',
    destination: 'Moon',
    summary: "Separate an instrument's operating status from the later use of its records.",
    guide:
      "Whether equipment is operating and whether researchers can use its historical records are different questions. Compare the records about ALSEP shutdown and data recovery with NASA's report that Apollo-era retroreflector research continued in 2020. These statements do not establish the present condition of any individual reflector.",
    reflectionPrompt:
      "How can a mission's data continue to matter even when its equipment is no longer operating?",
    artifactIds: [
      'apollo-lunar-surface-experiments-package',
      'apollo-11-lunar-laser-retroreflector',
    ],
    claimIds: [
      'alsep-operations-ended',
      'alsep-data-recovery',
      'lrr-research-reported-in-2020',
    ],
  },
]

function resolveRecords(ids, recordsById, recordType, moduleId) {
  return ids.map((recordId) => {
    const record = recordsById.get(recordId)

    if (!record) {
      throw new Error(
        `Discovery module "${moduleId}" references missing ${recordType} "${recordId}".`,
      )
    }

    return record
  })
}

export const discoveryModules = moduleRecords.map((module) => ({
  ...module,
  artifacts: resolveRecords(module.artifactIds, artifactsById, 'artifact', module.moduleId),
  claims: resolveRecords(module.claimIds, claimsById, 'claim', module.moduleId),
}))

import { ArrowUpRight, BookOpen, CircleHelp } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import SourceReference from '../components/artifact/SourceReference.jsx'
import PageIntro from '../components/ui/PageIntro.jsx'
import { discoveryModules } from '../data/discovery.js'

function getConfidenceLabel(confidence) {
  return confidence === 'unverified' ? 'Unverified' : `Confidence: ${confidence}`
}

function DiscoveryRoomPage() {
  const [selectedModuleId, setSelectedModuleId] = useState(
    discoveryModules[0]?.moduleId ?? null,
  )
  const selectedModule =
    discoveryModules.find((module) => module.moduleId === selectedModuleId) ?? null

  return (
    <div className="page-width content-page discovery-page">
      <PageIntro
        description="Build a clearer picture of lunar and Martian exploration by following the questions, equipment, and evidence in the collection."
        eyebrow="LEARN BY INVESTIGATING"
        title="Discovery Room"
      />

      <section
        aria-label="Learning modules"
        className="discovery-learning"
      >
        <div className="discovery-module-list">
          <div className="discovery-section-heading">
            <p className="eyebrow">LEARNING MODULES</p>
            <h2>Choose a topic to explore</h2>
          </div>
          <div role="group" aria-label="Choose a learning module">
            {discoveryModules.map((module, index) => (
              <button
                aria-pressed={selectedModuleId === module.moduleId}
                className={`discovery-module-option${selectedModuleId === module.moduleId ? ' is-selected' : ''}`}
                key={module.moduleId}
                onClick={() => setSelectedModuleId(module.moduleId)}
                type="button"
              >
                <span className="discovery-module-number">
                  MODULE {String(index + 1).padStart(2, '0')}
                </span>
                <span className="discovery-module-title">{module.title}</span>
                <span className="discovery-module-summary">{module.summary}</span>
                <span className="discovery-module-destination">{module.destination}</span>
              </button>
            ))}
          </div>
          <p className="visually-hidden" role="status">
            {selectedModule
              ? `Selected learning module: ${selectedModule.title}`
              : 'No learning module is available.'}
          </p>
        </div>

        {selectedModule && (
          <article
            aria-labelledby="selected-module-title"
            className="discovery-module-detail"
          >
            <div className="discovery-editorial-label">
              <BookOpen aria-hidden="true" size={14} />
              <span>SPACE LEGACY LEARNING GUIDE</span>
            </div>
            <h2 id="selected-module-title">{selectedModule.title}</h2>
            <p className="discovery-module-guide">{selectedModule.guide}</p>
            <p className="discovery-editorial-note">
              This plain-language guide is newly authored for SPACE LEGACY, not a NASA
              quotation. Factual details are linked to the existing claim records below.
            </p>

            <div className="discovery-module-artifacts">
              <p className="control-kicker">RELATED EXHIBITS</p>
              <div>
                {selectedModule.artifacts.map((artifact) => (
                  <Link
                    className="discovery-artifact-link"
                    key={artifact.artifactId}
                    to={`/artifacts/${artifact.artifactId}`}
                  >
                    {artifact.commonName}
                    <ArrowUpRight aria-hidden="true" size={13} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="discovery-reflection">
              <p className="control-kicker">THINK ABOUT IT</p>
              <p>{selectedModule.reflectionPrompt}</p>
              <span>No scored answer - use the evidence to form your own explanation.</span>
            </div>

            <div className="discovery-claims">
              <div className="discovery-claims-heading">
                <p className="control-kicker">CLAIM RECORDS TO INVESTIGATE</p>
                <span>{selectedModule.claims.length}</span>
              </div>
              {selectedModule.claims.map((claim) => (
                <article className="discovery-claim" key={claim.claimId}>
                  <div className="discovery-claim-meta">
                    <span>{claim.artifact?.commonName ?? claim.artifactId}</span>
                    <span
                      className={
                        claim.confidence === 'unverified'
                          ? 'discovery-confidence is-unverified'
                          : 'discovery-confidence'
                      }
                    >
                      {getConfidenceLabel(claim.confidence)}
                    </span>
                  </div>
                  <p className="discovery-claim-text">{claim.claimText}</p>
                  {claim.verificationNote && (
                    <p className="discovery-claim-note">{claim.verificationNote}</p>
                  )}
                  {claim.sources.length > 0 && (
                    <div className="discovery-claim-sources">
                      {claim.sources.map((source) => (
                        <SourceReference
                          compact
                          key={source.sourceId}
                          source={source}
                        />
                      ))}
                    </div>
                  )}
                  <Link
                    className="discovery-evidence-link"
                    to={`/evidence#claim-${claim.claimId}`}
                  >
                    Inspect this claim in Evidence Explorer
                    <ArrowUpRight aria-hidden="true" size={12} />
                  </Link>
                </article>
              ))}
            </div>
          </article>
        )}
      </section>

      <section aria-labelledby="discovery-quiz-title" className="discovery-quiz">
        <span aria-hidden="true" className="discovery-quiz-icon">
          <CircleHelp size={20} strokeWidth={1.5} />
        </span>
        <div>
          <p className="eyebrow">KNOWLEDGE CHECK</p>
          <h2 id="discovery-quiz-title">Quiz questions are not available yet</h2>
          <p>
            No <code>quizzes.json</code> file or quiz records were found in the project.
            Without existing question text, answer choices, and answer keys, a scored quiz
            cannot be built accurately. No questions or answer explanations have been
            invented.
          </p>
          <p className="discovery-quiz-count" role="status">
            0 quiz questions available
          </p>
        </div>
      </section>
    </div>
  )
}

export default DiscoveryRoomPage

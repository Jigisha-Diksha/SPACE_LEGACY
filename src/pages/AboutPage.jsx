import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Database,
  FileText,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/ui/PageIntro.jsx'
import artifacts from '../data/artifacts.json'
import claims from '../data/claims.json'
import missions from '../data/missions.json'
import sources from '../data/sources.json'

const sourceGroups = [
  {
    key: 'retrieved',
    title: 'Source content retrieved and reviewed',
    description:
      'These records were retrievable for this review. Their claims are still limited to what the source itself says.',
    label: 'Content reviewed',
  },
  {
    key: 'metadata-retrieved',
    title: 'Record or abstract reviewed',
    description:
      'The catalog record or abstract was available; the complete linked technical report was not independently reviewed.',
    label: 'Metadata / abstract',
  },
  {
    key: 'blocked',
    title: 'Not retrieved for this review',
    description:
      'These links remain listed for transparency, but their unavailable content is not treated as verified evidence.',
    label: 'Not retrieved',
  },
]

function AboutPage() {
  return (
    <div className="page-width content-page about-page">
      <PageIntro
        description="SPACE LEGACY is an independent educational project developed around the 2026 NASA Space Apps Challenge. It helps visitors follow the stories, engineering, science, and evidence behind selected equipment sent to the Moon and Mars."
        eyebrow="ABOUT THE PROJECT"
        title="Every mission leaves a legacy."
      />

      <div className="about-sections">
        <section aria-labelledby="about-purpose">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <BookOpenText size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">WHY THIS MUSEUM EXISTS</p>
              <h2 id="about-purpose">Purpose and audience</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              Space equipment is often remembered through a mission's headline
              moments. SPACE LEGACY offers another way in: start with a machine or
              experiment, then explore why it was sent, how it was designed, what
              its evidence supports, and what remains uncertain.
            </p>
            <p>
              The collection is designed for students, educators, and space
              enthusiasts. It aims to make mission records and technical ideas
              approachable without smoothing away scientific caveats.
            </p>
            <p className="about-project-boundary">
              This is an independent educational project. It is not affiliated
              with, sponsored by, or endorsed by NASA.
            </p>
          </div>
        </section>

        <section aria-labelledby="about-method">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <Database size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">HOW EXHIBITS ARE ORGANIZED</p>
              <h2 id="about-method">A connected story, not a fact dump</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              Each exhibit follows a consistent path through the available
              records:
            </p>
            <ol className="about-method-steps">
              <li><span>01</span>Artifact</li>
              <li><span>02</span>Mission</li>
              <li><span>03</span>Engineering</li>
              <li><span>04</span>Discoveries</li>
              <li><span>05</span>Outcome</li>
              <li><span>06</span>Legacy</li>
            </ol>
            <p>
              The sequence is a presentation method—not a claim that every
              instrument has a complete or verified record in every category.
            </p>
          </div>
        </section>

        <section aria-labelledby="about-evidence">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <FileText size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">TRACEABLE CLAIMS</p>
              <h2 id="about-evidence">Research and evidence</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              Scientific content is kept in structured artifact, mission, claim,
              and source records. Claims link to their supporting source records
              and include verification notes; dates retain their available
              precision, and missing or uncertain information is not silently
              filled in. A working source URL alone does not establish a claim.
            </p>
            <p>
              The current dataset contains {artifacts.length} artifacts,{' '}
              {missions.length} mission records, {claims.length} claims, and{' '}
              {sources.length} sources. These are counts from the project files,
              not a live NASA or NSSDC feed.
            </p>
            <Link className="button button-outline about-inline-link" to="/evidence">
              Inspect claims and sources <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </section>

        <section aria-labelledby="about-sources">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <Database size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">WHAT WAS REVIEWED</p>
              <h2 id="about-sources">Source transparency and limitations</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              NASA mission pages, historical material, and technical-report
              records are used where the available source content directly
              supports a claim. NASA publications are not automatically treated
              as primary evidence for every historical summary; the source's role
              depends on the claim.
            </p>

            <div className="about-limitations">
              <article>
                <h3>Historical NSSDC catalog</h3>
                <p>
                  The project records historical identifiers from the 1974 NSSDC
                  <em> Data Catalog of Satellite Experiments — Planetology,
                  Supplement No. 2d</em>. The catalog PDF was not retrieved, so
                  those identifiers have not been independently verified against
                  the document and no page references are asserted. Apollo 11's
                  EASEP package and its laser-ranging experiment remain distinct
                  from the later ALSEP arrays. This project has no live NSSDC
                  integration.
                </p>
              </article>
              <article>
                <h3>Spirit date uncertainties</h3>
                <p>
                  The March 2010 last-communication month and the exact May 25,
                  2011 end-of-contact-attempts date remain unverified in the
                  records reviewed. Spirit's exact landing date is also not
                  established by the retrieved source text. These dates retain
                  their unverified or partial-verification flags.
                </p>
              </article>
              <article>
                <h3>Access is not the same as verification</h3>
                <p>
                  Some NASA records were retrieved as page content, some NTRS
                  sources only as record metadata or abstracts, and some
                  references could not be retrieved. The register below preserves
                  those distinctions; a source link may be available even when
                  its contents could not be reviewed here.
                </p>
              </article>
            </div>

            <div className="about-source-register">
              {sourceGroups.map((group) => {
                const groupedSources = sources.filter(
                  (source) => source.retrievalStatus === group.key,
                )

                if (groupedSources.length === 0) return null

                return (
                  <details className="about-source-group" key={group.key}>
                    <summary>
                      <span>
                        <strong>{group.title}</strong>
                        <span>{group.description}</span>
                      </span>
                      <span className="about-source-count">
                        {groupedSources.length}
                      </span>
                    </summary>
                    <ul>
                      {groupedSources.map((source) => (
                        <li key={source.sourceId}>
                          <a
                            href={source.url}
                            rel="noreferrer"
                            target="_blank"
                          >
                            <span>{source.title}</span>
                            <ArrowUpRight aria-hidden="true" size={13} />
                          </a>
                          <span className="about-source-meta">
                            {source.organization} · {source.sourceType} ·{' '}
                            {group.label}
                          </span>
                          {source.verificationNote && (
                            <p>{source.verificationNote}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                )
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="about-learning">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <UsersRound size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">LEARNING BY INVESTIGATING</p>
              <h2 id="about-learning">Educational content and quiz status</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              Discovery Room guides include SPACE LEGACY-authored explanatory
              framing for students. Factual details are connected to the existing
              claim and source records; the guides are not NASA quotations.
            </p>
            <p>
              Interactive quiz content is not available yet because the project
              contains no validated quiz records. The Discovery Room does not
              invent questions, answer keys, or explanations.
            </p>
            <Link
              className="button button-outline about-inline-link"
              to="/discovery-room"
            >
              Visit the Discovery Room <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </section>

        <section aria-labelledby="about-ai">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <BookOpenText size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">DEVELOPMENT DISCLOSURE</p>
              <h2 id="about-ai">AI-use statement</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              The repository's available documentation and project workflow do
              not record whether AI tools were used during development. SPACE
              LEGACY therefore makes no claim either way.
            </p>
          </div>
        </section>

        <section aria-labelledby="about-credits">
          <div className="about-section-heading">
            <span aria-hidden="true" className="about-section-icon">
              <BookOpenText size={19} strokeWidth={1.6} />
            </span>
            <div>
              <p className="eyebrow">ACKNOWLEDGEMENTS</p>
              <h2 id="about-credits">Credits</h2>
            </div>
          </div>
          <div className="about-section-body">
            <p>
              Scientific source credits are listed in the source register above
              and in the evidence records. Image attribution is shown alongside
              each image using its recorded credit, including NASA and
              NASA/JPL-Caltech where specified. No individual contributor names
              are documented in the project files reviewed.
            </p>
          </div>
        </section>
      </div>

      <div className="about-bottom-links">
        <Link className="text-link" to="/explore">
          Explore the artifacts <ArrowRight aria-hidden="true" size={14} />
        </Link>
        <a
          className="text-link"
          href="https://www.nasa.gov/"
          rel="noreferrer"
          target="_blank"
        >
          NASA official website <ArrowUpRight aria-hidden="true" size={13} />
        </a>
      </div>
    </div>
  )
}

export default AboutPage

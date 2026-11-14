<p align="center">
  <img src="./public/space-legacy.svg" width="76" height="76" alt="SPACE LEGACY orbital mark" />
</p>

<h1 align="center">SPACE LEGACY</h1>

<p align="center">
  <strong>Every Machine Has a Story. Every Mission Leaves a Legacy.</strong>
</p>

<p align="center">
  An interactive scientific museum about the equipment humans sent to the Moon and Mars -- and the knowledge those missions left behind.
</p>

<p align="center">
  <a href="https://space-legacy-museum.netlify.app/"><strong>Visit the museum</strong></a>
  &nbsp;|&nbsp;
  <a href="#inside-the-museum">Explore the experience</a>
  &nbsp;|&nbsp;
  <a href="#research-and-evidence">Read our research approach</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-2026%20NASA%20Space%20Apps%20Challenge-101a2b?style=flat-square" alt="Project for the 2026 NASA Space Apps Challenge" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=101a2b" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
</p>

<p align="center">
  <img src="./docs/space-legacy-overview.svg" alt="SPACE LEGACY infographic: 4 artifacts, 8 missions, 36 scientific claims, 11 sources, 14 dated events, and 4 learning guides, connected through an artifact-to-evidence story path." width="100%" />
</p>

---

## A legacy you can explore

Space exploration does not end when a mission is over. Hardware, measurements, engineering decisions, and unanswered questions all become part of its legacy.

**SPACE LEGACY** turns that story into a digital museum. Visitors can explore Moon and Mars artifacts, follow mission events, and trace scientific statements back to their sources. The experience is designed for students, educators, and anyone curious about how exploration works -- and what we can responsibly say about it.

Created for the **2026 NASA Space Apps Challenge**, SPACE LEGACY is an independent educational project. It is not an official NASA website and is not affiliated with or endorsed by NASA.

## Inside the museum

| Experience | What visitors can do |
| --- | --- |
| **Explore** | Browse the artifact collection and narrow it by destination, category, status, or search. |
| **Artifact exhibits** | Explore mission context, engineering, discoveries, outcomes, and legacy across the collection. |
| **Mission timeline** | Scan dated events while retaining the date precision and verification status of the underlying records. |
| **Evidence Explorer** | Inspect scientific claims and follow their source references. |
| **Discovery Room** | Use four student-friendly learning guides to connect artifacts, missions, and evidence. |
| **About and methodology** | Learn how the project handles sources, uncertainty, and educational framing. |

### A visitor's journey

```mermaid
flowchart LR
    A["Choose Moon or Mars"] --> B["Explore an artifact"]
    B --> C["Follow mission events"]
    B --> D["Inspect claims and sources"]
    C --> D
    D --> E["Continue learning in Discovery Room"]
```

The infographic above summarizes the current data snapshot. Interactive quiz questions are not available because no validated quiz records exist; the museum does not invent questions, answers, or explanations to fill that gap.

## Research and evidence

Scientific content is kept separate from presentation components in `src/data/`. Records are connected through stable IDs, and the data model supports source references and claim-level evidence.

We aim to:

- Link scientific claims to their supporting references.
- Preserve uncertainty instead of turning approximate or disputed dates into precise facts.
- Distinguish an event such as a mission ending from the physical status of equipment left behind.
- Keep Apollo 11 EASEP distinct from later ALSEP arrays and treat its retroreflector as a separate experiment.
- Make source and verification limitations visible to visitors.

### Known limitations

- The historical NSSDC catalog identifiers in the project are recorded for reference but have **not** been independently verified against the original PDF catalog.
- Some Spirit contact-history dates remain unresolved and are identified as unverified.
- Source URL format validation does not prove that a page is reachable or that it supports a particular claim.
- The site does not use a live NASA or NSSDC data integration.
- Discovery Room guides include SPACE LEGACY-authored explanatory framing; factual details are tied to the project's evidence.

For details, see [the methodology](docs/methodology.md), [source notes](docs/sources.md), and [data documentation](src/data/README.md).

## Built with

- **React** and **Vite**
- **Tailwind CSS** with the official Vite plugin
- **React Router** for museum routes
- **Framer Motion** for restrained interface motion
- **Lucide React** for icons
- Structured JSON and JavaScript data modules for artifacts, missions, claims, sources, and timeline content

The MVP is a static front-end application: no backend, database, account system, or environment variables are required.

## Project structure

```text
public/                  Static assets, favicon, robots.txt, sitemap.xml
scripts/                 Scientific data validation
src/
  app/                   Application routes
  components/            Reusable exhibit, collection, evidence, and layout UI
  data/                  Structured records, schemas, and data helpers
  pages/                 Home, Explore, exhibits, Timeline, Evidence, and more
  styles/                Global styles and design tokens
docs/                    Research methodology and source notes
```

## Run locally

**Requirements:** Node.js 22 or later and npm.

```sh
git clone https://github.com/Mukesh-219/SPACE_LEGACY.git
cd SPACE_LEGACY
npm ci
npm run dev
```

Vite prints the local development URL after startup.

### Verify a production build

```sh
npm run build
npm run lint
npm run validate
npm run preview
```

The production output is written to `dist/`. `npm run validate` checks data relationships, required references, historical catalog reference status, and URL syntax; it does not independently verify every source's contents or availability.

## Deploy to Netlify

The repository includes [`netlify.toml`](netlify.toml), which configures the production build, `dist` publish directory, supported client-side routes, artifact routes, and a true 404 response for unknown URLs. No environment variables are required.

### Netlify UI

1. Import this repository into Netlify.
2. Use `npm run build` as the build command and `dist` as the publish directory.
3. Deploy the site.

### Netlify CLI

After authenticating with Netlify and linking this directory to the intended site:

```sh
npm ci
npm run build
netlify deploy --prod --dir=dist
```

Do not link this project to an unrelated Netlify site. The current public deployment is <https://space-legacy-museum.netlify.app/>.

## A note on affiliation

SPACE LEGACY is an independent educational project created for the 2026 NASA Space Apps Challenge. NASA and NSSDC are referenced as sources where applicable; their names do not indicate a partnership, endorsement, or official affiliation.

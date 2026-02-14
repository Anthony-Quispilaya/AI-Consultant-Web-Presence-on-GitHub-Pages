export default function Projects({ content }) {
  return (
    <section className="section" id="projects" aria-label="Proof and projects">
      <div className="container">
        <header className="sectionHeader">
          <h2 className="h2">Proof / Projects</h2>
          <p className="muted">Representative work (samples/placeholders are clearly labeled).</p>
        </header>

        <div className="stack">
          {content.projects.map((p) => (
            <article key={p.name} className="card">
              <div className="rowBetween">
                <h3 className="h3">{p.name}</h3>
                <div className="pillRow" aria-label="Tech stack">
                  {p.tech.map((t) => (
                    <span key={t} className="pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="twoCol">
                <div>
                  <p className="label">Problem</p>
                  <p className="body">{p.problem}</p>
                </div>
                <div>
                  <p className="label">Solution</p>
                  <p className="body">{p.solution}</p>
                </div>
              </div>

              {p.links?.length ? (
                <div className="metaLinks" aria-label="Project links">
                  {p.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

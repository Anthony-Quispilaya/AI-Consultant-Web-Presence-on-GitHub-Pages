export default function Services({ content }) {
  return (
    <section className="section" id="services" aria-label="Services">
      <div className="container">
        <header className="sectionHeader">
          <h2 className="h2">Services</h2>
          <p className="muted">Three ways I typically help teams move faster with AI.</p>
        </header>

        <div className="grid3">
          {content.services.map((s) => (
            <article key={s.name} className="card">
              <h3 className="h3">{s.name}</h3>
              <p className="body">{s.description}</p>
              <ul className="list">
                {s.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

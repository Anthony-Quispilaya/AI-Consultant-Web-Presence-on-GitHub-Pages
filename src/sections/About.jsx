export default function About({ content }) {
  return (
    <section className="section" id="about" aria-label="About">
      <div className="container">
        <header className="sectionHeader">
          <h2 className="h2">About</h2>
          <p className="muted">How I work and what to expect.</p>
        </header>

        <article className="card">
          <div className="prose">
            {content.about.split('\n').map((line, idx) => (
              <p key={idx} className="body">
                {line.trim().length ? line : '\u00A0'}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

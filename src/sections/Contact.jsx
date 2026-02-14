export default function Contact({ content }) {
  const { email, linkedin, github, website } = content.contact

  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="container">
        <header className="sectionHeader">
          <h2 className="h2">Contact</h2>
          <p className="muted">Email is the fastest way to reach me.</p>
        </header>

        <div className="grid2">
          <article className="card">
            <p className="label">Email</p>
            <p className="body">
              <a className="linkStrong" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
            <p className="muted">This opens your mail client — no forms, no subscriptions.</p>
          </article>

          <article className="card">
            <p className="label">Links</p>
            <div className="stack">
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={website} target="_blank" rel="noreferrer">
                Website
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

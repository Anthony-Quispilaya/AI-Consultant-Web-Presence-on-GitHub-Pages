export default function Hero({ content }) {
  const { name, title, location, tagline, contact, branding } = content

  return (
    <section className="section hero" id="top" aria-label="Hero">
      <div className="container">
        <div className="heroCard">
          <div className="heroLogo" aria-hidden="true">
            {branding?.logoText || name
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((s) => s[0])
              .join('')}
          </div>

          <div>
            <p className="kicker">{title}</p>
            <h1 className="h1">{name}</h1>
            <p className="lede">{tagline}</p>
            {location ? <p className="muted">Based in {location}</p> : null}

            <div className="heroActions">
              <a className="btn" href={`mailto:${contact.email}`}>
                Email
              </a>
              <a className="btn ghost" href="#services">
                View services
              </a>
            </div>

            <div className="metaLinks" aria-label="Primary links">
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={contact.website} target="_blank" rel="noreferrer">
                Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

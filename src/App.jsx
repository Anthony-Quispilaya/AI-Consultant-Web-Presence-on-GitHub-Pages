import { loadContent } from './lib/loadContent'

import Hero from './sections/Hero'
import Services from './sections/Services'
import Projects from './sections/Projects'
import About from './sections/About'
import Contact from './sections/Contact'

function App() {
  let content
  let error

  try {
    content = loadContent()
  } catch (err) {
    error = err
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '32px 18px' }}>
        <h1 className="h2">Content error</h1>
        <p className="muted">
          The site content failed to load. Check <strong>content/site.yaml</strong>.
        </p>
        <pre className="card" style={{ whiteSpace: 'pre-wrap' }}>
          {String(error?.message || error)}
        </pre>
      </div>
    )
  }

  const accent = content.branding?.accentColor

  return (
    <div style={{ '--accent': accent }}>
      <header className="nav" role="banner">
        <div className="container">
          <div className="navInner">
            <a className="brand" href="#top" aria-label="Go to top">
              <span className="brandMark" aria-hidden="true">
                {content.branding?.logoText || 'AQ'}
              </span>
              <span className="brandText">
                <strong>{content.name}</strong>
                <span>{content.title}</span>
              </span>
            </a>

            <nav className="navLinks" aria-label="Primary">
              <a href="#services">Services</a>
              <a href="#projects">Proof</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <Hero content={content} />
        <Services content={content} />
        <Projects content={content} />
        <About content={content} />
        <Contact content={content} />
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container">
          <div className="rowBetween">
            <div>
              <strong>{content.name}</strong>
              <div className="muted" style={{ marginTop: 6 }}>
                {content.tagline}
              </div>
            </div>
            <div className="metaLinks">
              <a href={`mailto:${content.contact.email}`}>Email</a>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

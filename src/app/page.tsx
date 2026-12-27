const plannedSections = [
  {
    number: "01",
    title: "Services",
    description: "A clear overview of the services confirmed for launch.",
  },
  {
    number: "02",
    title: "Selected work",
    description: "Verified projects with accurate descriptions and context.",
  },
  {
    number: "03",
    title: "Insights",
    description: "Useful articles and technical perspectives.",
  },
] as const;

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="ABX Digital Solutions home">
          <span className="wordmark-mark" aria-hidden="true">
            A
          </span>
          <span>
            <strong>ABX</strong>
            <small> DIGITAL SOLUTIONS</small>
          </span>
        </a>

        <span className="header-note">Independent digital practice</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          JAHANZAIB ABX
        </p>

        <h1 id="hero-title">
          Building digital
          <br />
          experiences that
          <br />
          <span>drive business growth.</span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            ABX Digital Solutions is shaping a focused digital presence.
            Verified services, selected work, and useful insights will be
            published here as they are ready.
          </p>
          <p className="hero-index">
            <span>01</span> / DIGITAL
            <br />
            <span>02</span> / EXPERIENCE
            <br />
            <span>03</span> / GROWTH
          </p>
        </div>
      </section>

      <section className="roadmap" aria-labelledby="roadmap-title">
        <div className="section-heading">
          <p className="eyebrow">THE PLATFORM</p>
          <h2 id="roadmap-title">Built with clarity. Published with purpose.</h2>
        </div>

        <div className="planned-list">
          {plannedSections.map((section) => (
            <article className="planned-item" key={section.number}>
              <span className="planned-number">{section.number}</span>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <span className="planned-status">IN DEVELOPMENT</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} ABX Digital Solutions</span>
        <span>Jahanzaib ABX</span>
      </footer>
    </main>
  );
}

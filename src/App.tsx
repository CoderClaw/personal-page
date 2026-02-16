import './App.css'
import { useLanguage } from './i18n'
import { useTheme } from './useTheme'
import P5Hero from './components/P5Hero'

function App() {
  const { language, setLanguage, copy } = useLanguage()
  const { theme, setTheme } = useTheme()

  return (
    <div className="app">
      <header className="nav">
        <div className="nav-left">
          <span className="prompt-mark">$</span>
          <span className="nav-name">{copy.nav.name}</span>
          <nav className="nav-links">
            {copy.nav.items.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="nav-right">
          <a className="btn btn-ghost" href="/cv.pdf" target="_blank" rel="noreferrer">
            {copy.nav.download}
          </a>
          <div className="toggle" aria-label={copy.nav.languageLabel}>
            <button
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
              type="button"
            >
              EN
            </button>
            <button
              className={language === 'es' ? 'is-active' : ''}
              onClick={() => setLanguage('es')}
              type="button"
            >
              ES
            </button>
          </div>
          <div className="toggle" aria-label={copy.nav.themeLabel}>
            <button
              className={theme === 'dark' ? 'is-active' : ''}
              onClick={() => setTheme('dark')}
              type="button"
            >
              Dark
            </button>
            <button
              className={theme === 'light' ? 'is-active' : ''}
              onClick={() => setTheme('light')}
              type="button"
            >
              Light
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="section hero">
          <div className="hero-grid">
            <article className="terminal">
              <div className="terminal-bar">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
                <span className="terminal-title">zsh - 80x24</span>
              </div>
              <div className="terminal-body">
                <p className="prompt">
                  <span className="prompt-mark">$</span> {copy.hero.command}
                </p>
                <h1 className="hero-title">{copy.hero.title}</h1>
                <p className="hero-subtitle">{copy.hero.subtitle}</p>
                <p className="prompt">
                  <span className="prompt-mark">$</span> {copy.hero.highlightsTitle}
                </p>
                <ul className="terminal-list">
                  {copy.hero.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="#projects">
                    {copy.hero.ctaPrimary}
                  </a>
                  <a className="btn btn-secondary" href={`mailto:${copy.whoami.email}`}>
                    {copy.hero.ctaSecondary}
                  </a>
                </div>
              </div>
              <div className="p5-shell">
                <P5Hero />
              </div>
            </article>

            <article className="whoami-card" id="about">
              <div className="whoami-header">
                <div className="avatar">A</div>
                <div>
                  <h2>{copy.whoami.title}</h2>
                  <p>{copy.whoami.lead}</p>
                </div>
              </div>
              <div className="whoami-actions">
                <a className="btn btn-secondary" href={`mailto:${copy.whoami.email}`}>
                  {copy.whoami.emailLabel}
                </a>
              </div>
              <div className="status-card">
                <div className="status-title">{copy.system.title}</div>
                <dl>
                  {copy.system.items.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </div>
        </section>

        <section className="section tech">
          <div className="section-header">
            <h2>{copy.tech.title}</h2>
          </div>
          <div className="marquee" aria-label={copy.tech.title}>
            <div className="marquee-track">
              {[...copy.tech.items, ...copy.tech.items].map((item, index) => (
                <span key={`${item}-${index}`} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="now" className="section personal">
          <div className="personal-grid">
            <div>
              <h2>{copy.personal.title}</h2>
              <p>{copy.personal.body}</p>
            </div>
            <a className="btn btn-primary" href={copy.personal.ctaLink}>
              {copy.personal.cta}
            </a>
          </div>
        </section>

        <section id="projects" className="section projects">
          <div className="section-header">
            <h2>{copy.projects.title}</h2>
          </div>
          <div className="project-grid">
            {copy.projects.items.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-head">
                  <h3>{project.title}</h3>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    github
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tech.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="blog" className="section blog">
          <div className="section-header">
            <h2>{copy.blog.title}</h2>
          </div>
          <div className="blog-list">
            {copy.blog.items.map((item) => (
              <article key={item.title} className="blog-item">
                <div className="blog-meta">
                  <span>{item.date}</span>
                  <span>{item.readTime}</span>
                </div>
                <a href={item.link}>{item.title}</a>
                <div className="blog-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="section-header">
            <h2>{copy.contact.title}</h2>
          </div>
          <p>{copy.contact.body}</p>
          <a className="btn btn-secondary" href={`mailto:${copy.contact.email}`}>
            {copy.contact.email}
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>{copy.footer.text}</span>
        <div className="footer-links">
          {copy.footer.links.map((item) => (
            <a key={item.label} href={item.link} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  )
}

export default App

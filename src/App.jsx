import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Palette,
  Phone,
  Printer,
  Sparkles,
  X,
} from 'lucide-react'
import {
  ARTIST_PROFILE,
  DISCIPLINE_FILTERS,
  EXPERIENCE_TIMELINE,
  PIPELINE_STEPS,
  SHIPPED_GAMES,
  TOOL_STACK,
} from './data/portfolioData'

function GameCaseStudy({ game, onOpenLightbox, onCopyHex, copiedHex }) {
  const [activeShotIdx, setActiveShotIdx] = useState(0)
  const activeShot = game.screenshots[activeShotIdx] || game.screenshots[0]

  return (
    <article id={`game-${game.id}`} className="game-case-card">
      <div
        className="game-case-glow"
        style={{ background: `radial-gradient(circle, ${game.accent}, ${game.accentSecondary})` }}
      />

      <div className="game-case-grid">
        {/* Left: Art Direction & Deliverables */}
        <div>
          <div className="game-header-row">
            <img src={game.icon} alt={`${game.title} icon`} className="game-icon-lg" />
            <div>
              <div className="game-badges">
                <span className="badge" style={{ borderColor: `${game.accent}66`, color: game.accent }}>
                  {game.categoryBadge}
                </span>
                {game.category && <span className="badge">{game.category}</span>}
                {game.rating && <span className="badge">{game.rating}</span>}
                <span className="badge">{game.downloads} Downloads</span>
                <span className="badge">{game.studio}</span>
              </div>
              <h3 className="game-title">{game.title}</h3>
            </div>
          </div>

          <p className="game-tagline">{game.tagline}</p>

          {game.gameplaySummary && (
            <p className="game-gameplay-summary">{game.gameplaySummary}</p>
          )}

          {game.gameModes?.length > 0 && (
            <div className="game-modes-block">
              <p className="deliverables-heading">Gameplay, Modes &amp; Activities Built</p>
              <div className="chip-wrap">
                {game.gameModes.map((mode) => (
                  <span key={mode} className="tool-chip">
                    {mode}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="deliverables-heading">Art &amp; UI Deliverables</p>
          <ul className="deliverables-list">
            {game.deliverables.map((item) => (
              <li key={item}>
                <span className="deliverable-bullet" style={{ backgroundColor: game.accent }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="deliverables-heading">Palette &amp; Visual Direction (Click to Copy Hex)</p>
          <div className="palette-row">
            {game.palette.map((swatch) => {
              const isCopied = copiedHex === swatch.hex
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  className="swatch-chip"
                  onClick={() => onCopyHex(swatch.hex)}
                  title={`Copy ${swatch.hex}`}
                >
                  <span className="swatch-dot" style={{ backgroundColor: swatch.hex }} />
                  <span>{swatch.name}</span>
                  <strong>{isCopied ? 'Copied' : swatch.hex}</strong>
                </button>
              )
            })}
          </div>

          <div className="game-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenLightbox(game, activeShotIdx)}
            >
              <Maximize2 size={15} />
              Inspect Full Artwork ({game.screenshots.length} Screens)
            </button>
            <a
              href={game.playUrl}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <ExternalLink size={15} />
              View on Google Play
            </a>
          </div>
        </div>

        {/* Right: Interactive Mobile Screen Frame + Thumbnail Selector */}
        <div className="gallery-stage">
          <div className="phone-frame">
            <button
              type="button"
              className="phone-screen-btn"
              onClick={() => onOpenLightbox(game, activeShotIdx)}
              aria-label={`Open ${activeShot.label} in lightbox`}
            >
              <img src={activeShot.src} alt={`${game.title} — ${activeShot.label}`} />
              <span className="zoom-hint">
                <Maximize2 size={12} />
                Zoom
              </span>
            </button>

            <div className="shot-caption-box">
              <div className="shot-caption-title">
                <span>{activeShot.label}</span>
                <span className="shot-focus-tag">{activeShot.focus}</span>
              </div>
              <p className="shot-caption-note">{activeShot.note}</p>
            </div>
          </div>

          <div className="thumb-rail" role="tablist" aria-label={`${game.title} screenshots`}>
            {game.screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={idx === activeShotIdx}
                className={`thumb-btn ${idx === activeShotIdx ? 'active' : ''}`}
                onClick={() => setActiveShotIdx(idx)}
                title={shot.label}
              >
                <img src={shot.src} alt={shot.label} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Print-only full gallery strip so exported PDF shows every screen */}
      <div className="print-shots-grid" aria-hidden="true">
        {game.screenshots.map((shot) => (
          <div key={shot.src} className="print-shot-item">
            <img src={shot.src} alt={shot.label} />
            <span>{shot.label}</span>
          </div>
        ))}
      </div>
    </article>
  )
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null) // { game, index }
  const [copiedField, setCopiedField] = useState('')
  const [copiedHex, setCopiedHex] = useState('')

  const filteredGames = useMemo(() => {
    if (activeFilter === 'all') return SHIPPED_GAMES
    return SHIPPED_GAMES.filter((g) => g.disciplines.includes(activeFilter))
  }, [activeFilter])

  useEffect(() => {
    if (!lightbox) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.game.screenshots.length,
              }
            : null,
        )
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.game.screenshots.length) %
                  prev.game.screenshots.length,
              }
            : null,
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightbox])

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(key)
      setTimeout(() => setCopiedField(''), 1800)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const copyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(''), 1500)
    } catch {
      // Fallback ignored
    }
  }

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <div className="app-shell">
        {/* Sticky Studio Header */}
        <header className="navbar">
          <div className="container navbar-inner">
            <a href="#top" className="brand-mark">
              <span className="brand-badge">DP</span>
              <span className="brand-text">
                <span className="brand-name">{ARTIST_PROFILE.name}</span>
                <span className="brand-role">2D Game Artist Portfolio</span>
              </span>
            </a>

            <nav className="nav-links" aria-label="Primary navigation">
              <a href="#games">Shipped Games</a>
              <a href="#pipeline">Pipeline &amp; Tools</a>
              <a href="#experience">Experience</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => window.print()}
                title="Save portfolio as PDF"
              >
                <Printer size={14} />
                Save PDF
              </button>
              <a href={ARTIST_PROFILE.cvPath} download="Divyang_Parmar_CV_2026.pdf" className="btn btn-sm">
                <Download size={14} />
                CV
              </a>
              <a href="#contact" className="btn btn-primary btn-sm">
                Contact
              </a>
            </div>
          </div>
        </header>

        <main id="top">
          {/* Hero Section */}
          <section className="hero">
            <div className="container hero-grid">
              <div>
                <div className="availability-pill">
                  <span className="pulse-dot" />
                  <span>Open to Remote 2D Game Artist Roles • Ahmedabad, India</span>
                </div>

                <h1 className="hero-title">
                  2D Game Art Built for{' '}
                  <span className="gradient-text">Live Mobile Hits.</span>
                </h1>

                <p className="hero-summary">{ARTIST_PROFILE.summary}</p>

                <div className="hero-cta-row">
                  <a href="#games" className="btn btn-primary">
                    <Palette size={16} />
                    Explore Shipped Games
                  </a>
                  <a
                    href={ARTIST_PROFILE.cvPath}
                    download="Divyang_Parmar_CV_2026.pdf"
                    className="btn"
                  >
                    <Download size={16} />
                    Download CV (PDF)
                  </a>
                  <a href={`mailto:${ARTIST_PROFILE.email}`} className="btn">
                    <Mail size={16} />
                    {ARTIST_PROFILE.email}
                  </a>
                </div>

                <div className="stats-strip">
                  {ARTIST_PROFILE.highlights.map((stat) => (
                    <div key={stat.label} className="stat-card">
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Live Titles Deck */}
              <div className="hero-showcase">
                <div className="hero-deck">
                  <div className="hero-deck-header">
                    <span className="hero-deck-title">Live Google Play Titles</span>
                    <span className="badge">
                      <Sparkles size={12} />3 Shipped Games
                    </span>
                  </div>

                  <div className="hero-game-stack">
                    {SHIPPED_GAMES.map((game) => (
                      <a key={game.id} href={`#game-${game.id}`} className="hero-game-pill">
                        <img src={game.icon} alt={game.title} className="hero-game-icon" />
                        <div className="hero-game-meta">
                          <h4>{game.title}</h4>
                          <p>{game.genre}</p>
                        </div>
                        <span className="hero-game-tag" style={{ color: game.accent }}>
                          {game.categoryBadge}
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="hero-trio-preview">
                    {SHIPPED_GAMES.map((game) => (
                      <button
                        key={game.id}
                        type="button"
                        className="hero-trio-thumb"
                        onClick={() => setLightbox({ game, index: 0 })}
                      >
                        <img src={game.screenshots[0].src} alt={game.title} />
                        <span className="hero-trio-caption">{game.screenshots[0].focus}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Shipped Games & Art Breakdown */}
          <section id="games" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">Featured Production Work</div>
                  <h2 className="section-title">Shipped Mobile Games &amp; Art Breakdown</h2>
                  <p className="section-subtitle">
                    Click any screenshot to inspect full-resolution UI, characters, environments, and store key art.
                  </p>
                </div>

                <div className="filter-bar" role="group" aria-label="Filter by art discipline">
                  {DISCIPLINE_FILTERS.map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
                      onClick={() => setActiveFilter(filter.id)}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="games-list">
                {filteredGames.map((game) => (
                  <GameCaseStudy
                    key={game.id}
                    game={game}
                    copiedHex={copiedHex}
                    onCopyHex={copyHex}
                    onOpenLightbox={(selectedGame, idx) =>
                      setLightbox({ game: selectedGame, index: idx })
                    }
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Pipeline & Tools */}
          <section id="pipeline" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">Production Speed + Craft</div>
                  <h2 className="section-title">Art Pipeline &amp; Software Stack</h2>
                  <p className="section-subtitle">
                    Built for high-volume mobile game studios—delivering consistent 100+ level art sets with hand-refined polish.
                  </p>
                </div>
              </div>

              <div className="pipeline-grid">
                {PIPELINE_STEPS.map((item) => (
                  <div key={item.step} className="pipeline-card">
                    <div className="step-num">STAGE {item.step}</div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="chip-wrap">
                      {item.tools.map((tool) => (
                        <span key={tool} className="tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="tools-matrix">
                {TOOL_STACK.map((group) => (
                  <div key={group.category} className="matrix-card">
                    <h4>
                      <Layers size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                      {group.category}
                    </h4>
                    <div className="chip-wrap">
                      {group.items.map((tool) => (
                        <span key={tool} className="tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Experience & Education */}
          <section id="experience" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">Background</div>
                  <h2 className="section-title">Experience &amp; Education</h2>
                </div>
              </div>

              <div className="timeline-grid">
                {EXPERIENCE_TIMELINE.map((entry) => (
                  <div key={entry.role} className="timeline-card">
                    <span className="timeline-period">{entry.period}</span>
                    <h3>{entry.role}</h3>
                    <div className="timeline-company">{entry.company}</div>
                    <ul className="timeline-points">
                      {entry.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Direct Recruiter Contact Banner */}
          <section id="contact" className="section">
            <div className="container">
              <div className="contact-banner">
                <div>
                  <div className="section-kicker">Ready for Production</div>
                  <h2>Let&apos;s Build Your Next Mobile Hit Together.</h2>
                  <p>
                    Available immediately for Remote 2D Game Artist opportunities. Happy to complete a quick studio art test or walk through layered PSD/vector source files on a call.
                  </p>
                </div>

                <div className="contact-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => copyText(ARTIST_PROFILE.email, 'email')}
                  >
                    {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                    {copiedField === 'email' ? 'Email Copied!' : ARTIST_PROFILE.email}
                  </button>

                  <button
                    type="button"
                    className="btn"
                    onClick={() => copyText(ARTIST_PROFILE.phone, 'phone')}
                  >
                    {copiedField === 'phone' ? <Check size={15} /> : <Phone size={15} />}
                    {copiedField === 'phone' ? 'Phone Copied!' : ARTIST_PROFILE.phone}
                  </button>

                  <a
                    href={ARTIST_PROFILE.cvPath}
                    download="Divyang_Parmar_CV_2026.pdf"
                    className="btn"
                  >
                    <Download size={15} />
                    Download CV
                  </a>
                </div>
              </div>

              <footer className="footer">
                <span>
                  <MapPin size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  {ARTIST_PROFILE.name} — {ARTIST_PROFILE.title} • {ARTIST_PROFILE.location}
                </span>
                <span>
                  <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    Back to Top <ArrowUpRight size={14} />
                  </a>
                </span>
              </footer>
            </div>
          </section>
        </main>
      </div>

      {/* Fullscreen Artwork Lightbox */}
      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.game.title} Artwork Inspector`}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>

            <div className="lightbox-img-wrap">
              <img
                src={lightbox.game.screenshots[lightbox.index].src}
                alt={lightbox.game.screenshots[lightbox.index].label}
              />
            </div>

            <div className="lightbox-info">
              <div className="game-header-row" style={{ marginBottom: 0 }}>
                <img
                  src={lightbox.game.icon}
                  alt={lightbox.game.title}
                  className="game-icon-lg"
                  style={{ width: 54, height: 54, borderRadius: 14 }}
                />
                <div>
                  <span className="badge" style={{ marginBottom: 6 }}>
                    Screen {lightbox.index + 1} of {lightbox.game.screenshots.length}
                  </span>
                  <h3 style={{ margin: 0 }}>{lightbox.game.title}</h3>
                </div>
              </div>

              <div>
                <div className="shot-focus-tag" style={{ marginBottom: 4 }}>
                  {lightbox.game.screenshots[lightbox.index].focus}
                </div>
                <h4 style={{ margin: '0 0 8px', fontSize: 19 }}>
                  {lightbox.game.screenshots[lightbox.index].label}
                </h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14.5 }}>
                  {lightbox.game.screenshots[lightbox.index].note}
                </p>
              </div>

              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index:
                        (prev.index - 1 + prev.game.screenshots.length) %
                        prev.game.screenshots.length,
                    }))
                  }
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.game.screenshots.length,
                    }))
                  }
                >
                  Next
                  <ChevronRight size={16} />
                </button>
                <a
                  href={lightbox.game.playUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={15} />
                  Google Play
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

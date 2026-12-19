import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Brush,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Gamepad2,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Palette,
  Phone,
  Printer,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import {
  ARTIST_PROFILE,
  DISCIPLINE_FILTERS,
  EXPERIENCE_TIMELINE,
  ONGOING_PROJECTS,
  PIPELINE_STEPS,
  SHIPPED_GAMES,
  TOOL_STACK,
} from './data/portfolioData'

const MOTIF_PATHS = [
  'M7 9h10a5 5 0 0 1 4.6 7l-.9 2a2.6 2.6 0 0 1-4.2.6L14 16h-4l-2.5 2.6a2.6 2.6 0 0 1-4.2-.6l-.9-2A5 5 0 0 1 7 9z',
  'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z',
  'M7 3h10l4 6-9 12L3 9z',
  'M4 8h4a2.5 2.5 0 1 1 5 0h4v4a2.5 2.5 0 1 1 0 5v4H4v-4a2.5 2.5 0 1 0 0-5z',
  'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
  'M13 2L4 14h7l-1 8 9-12h-7z',
]

function buildMotifs(seedInit, dark) {
  let seed = seedInit
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280
  const cols = dark
    ? ['#fb7185', '#a78bfa', '#fbbf24']
    : ['#e84855', '#7c3aed', '#f59e0b']
  const count = 16
  return Array.from({ length: count }, (_, i) => ({
    id: `${seedInit}-${i}`,
    d: MOTIF_PATHS[i % MOTIF_PATHS.length],
    size: Math.round(20 + rnd() * 28),
    x: (i / count) * 96 + rnd() * 6,
    y: 4 + rnd() * 88,
    color: cols[i % cols.length],
    opacity: Number(((dark ? 0.14 : 0.15) + rnd() * 0.1).toFixed(2)),
    duration: (10 + rnd() * 9).toFixed(1),
    delay: (rnd() * 9).toFixed(1),
    mx: Math.round(10 + rnd() * 22),
    my: Math.round(12 + rnd() * 26),
    rot: Math.round(rnd() * 70 - 35),
  }))
}

function FloatingGameMotifs({ seed = 7, dark = false }) {
  const motifs = useMemo(() => buildMotifs(seed, dark), [seed, dark])
  return (
    <div className="fx-layer" aria-hidden="true">
      {motifs.map((m) => (
        <svg
          key={m.id}
          viewBox="0 0 24 24"
          className="fx-icon"
          style={{
            '--s': `${m.size}px`,
            '--x': `${m.x.toFixed(1)}%`,
            '--y': `${m.y.toFixed(1)}%`,
            '--c': m.color,
            '--o': m.opacity,
            '--t': `${m.duration}s`,
            '--dl': `-${m.delay}s`,
            '--mx': `${m.mx}px`,
            '--my': `${m.my}px`,
            '--r': `${m.rot}deg`,
          }}
        >
          <path d={m.d} fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}

const CRAFT_DISCIPLINES = [
  {
    title: 'Characters & Mascots',
    desc: 'Expressive mascots, secondary cast, facial emotion sheets, and modular dress-up outfit layering ready for animation.',
    Icon: Sparkles,
  },
  {
    title: 'Game UI & Icon Systems',
    desc: 'Clean casual HUDs, 100+ distinct mini-game thumbnail tiles, kids-friendly buttons, and world-unlock progression badges.',
    Icon: LayoutGrid,
  },
  {
    title: 'Illustrated Environments',
    desc: 'Cozy painted daycare rooms, warm circus stages, and 100+ hand-drawn style global landmarks with layered visual depth.',
    Icon: Palette,
  },
  {
    title: 'Props & State Polish',
    desc: 'Tactile food props, medical/toy items, and before/after vector prop states built for instant gameplay readability.',
    Icon: Brush,
  },
  {
    title: 'Store Key Art & Screenshots',
    desc: 'High-CTR Google Play icons, feature banners, and Store screenshot layouts crafted in Photoshop & Illustrator.',
    Icon: Sparkles,
  },
  {
    title: 'AI-Assisted Studio Pipeline',
    desc: 'Fast concept & variation exploration with Antigravity, Copilot, and Gemini/ChatGPT, finished by hand in Photoshop & Illustrator.',
    Icon: Gamepad2,
  },
]

function GameCaseStudy({ game, onOpenLightbox, onCopyHex, copiedHex }) {
  const [activeShotIdx, setActiveShotIdx] = useState(0)
  const activeShot = game.screenshots[activeShotIdx] || game.screenshots[0]

  return (
    <article id={`game-${game.id}`} className="case-card">
      <div
        className="case-glow"
        style={{ background: `radial-gradient(circle, ${game.accent}, ${game.accentSecondary})` }}
      />

      <div className="case-grid">
        <div className="case-info">
          <div className="case-header">
            <img src={game.icon} alt={`${game.title} icon`} className="case-icon" />
            <div>
              <div className="badge-row">
                {game.isOngoing && (
                  <span className="pill-badge ongoing">
                    <span className="ongoing-dot" />
                    Ongoing Project
                  </span>
                )}
                <span className="pill-badge accent" style={{ borderColor: `${game.accent}55`, color: game.isOngoing ? '#0e7490' : game.accent }}>
                  {game.categoryBadge}
                </span>
                {game.category && <span className="pill-badge">{game.category}</span>}
                {game.rating && (
                  <span className="pill-badge rating">
                    <Star size={12} fill="currentColor" />
                    {game.rating.replace('★', '')}
                  </span>
                )}
                <span className="pill-badge">
                  {game.isOngoing ? game.downloads : `${game.downloads} Downloads`}
                </span>
                <span className="pill-badge">{game.studio}</span>
              </div>
              <h3 className="case-title">{game.title}</h3>
            </div>
          </div>

          <p className="case-tagline">{game.tagline}</p>

          {game.gameplaySummary && (
            <div className="gameplay-box">{game.gameplaySummary}</div>
          )}

          {game.gameModes?.length > 0 && (
            <div className="modes-section">
              <p className="mini-heading">Gameplay, Modes &amp; Activities Built</p>
              <div className="chip-cloud">
                {game.gameModes.map((mode) => (
                  <span key={mode} className="soft-chip">
                    {mode}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="mini-heading">Art &amp; UI Deliverables</p>
          <ul className="deliverables-ul">
            {game.deliverables.map((item) => (
              <li key={item}>
                <span className="bullet-dot" style={{ backgroundColor: game.accent }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mini-heading">Color Palette (Click to Copy Hex)</p>
          <div className="swatch-row">
            {game.palette.map((swatch) => {
              const isCopied = copiedHex === swatch.hex
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  className="swatch-btn"
                  onClick={() => onCopyHex(swatch.hex)}
                  title={`Copy ${swatch.hex}`}
                >
                  <span className="swatch-dot" style={{ backgroundColor: swatch.hex }} />
                  <span>{swatch.name}</span>
                  <strong>{isCopied ? 'Copied!' : swatch.hex}</strong>
                </button>
              )
            })}
          </div>

          <div className="case-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenLightbox(game, activeShotIdx)}
            >
              <Maximize2 size={15} />
              Inspect Full Artwork ({game.screenshots.length} Screens)
            </button>
            <a href={game.playUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <ExternalLink size={15} />
              {game.ctaLabel || 'Google Play'}
            </a>
          </div>
        </div>

        <div className={`case-media ${game.mediaWide ? 'wide' : ''}`}>
          <div className="device-mockup">
            <button
              type="button"
              className={`device-screen-btn ${game.mediaWide ? 'wide' : ''} ${
                game.mediaWide && !activeShot.isCover ? 'sheet' : ''
              }`}
              onClick={() => onOpenLightbox(game, activeShotIdx)}
              aria-label={`Open ${activeShot.label} in lightbox`}
            >
              <img src={activeShot.src} alt={`${game.title} — ${activeShot.label}`} />
              <span className="zoom-pill">
                <Maximize2 size={12} />
                Full View
              </span>
            </button>

            <div className="screen-caption">
              <div className="screen-caption-top">
                <strong>{activeShot.label}</strong>
                <span className="focus-pill">{activeShot.focus}</span>
              </div>
              <p>{activeShot.note}</p>
            </div>
          </div>

          <div
            className={`thumb-strip ${game.mediaWide ? 'wide' : ''}`}
            role="tablist"
            aria-label={`${game.title} screenshots`}
          >
            {game.screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={idx === activeShotIdx}
                className={`thumb-item ${game.mediaWide ? 'wide' : ''} ${
                  idx === activeShotIdx ? 'active' : ''
                }`}
                onClick={() => setActiveShotIdx(idx)}
                title={shot.label}
              >
                <img src={shot.src} alt={shot.label} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Print-only gallery strip */}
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
  const [lightbox, setLightbox] = useState(null)
  const [copiedField, setCopiedField] = useState('')
  const [copiedHex, setCopiedHex] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProg, setScrollProg] = useState(0)

  const heroArtRef = useRef(null)
  const carouselRef = useRef(null)
  const navRef = useRef(null)

  const allProjects = useMemo(() => [...SHIPPED_GAMES, ...ONGOING_PROJECTS], [])

  const filteredGames = useMemo(() => {
    if (activeFilter === 'all') return allProjects
    return allProjects.filter((g) => g.disciplines.includes(activeFilter))
  }, [activeFilter, allProjects])

  const allScreens = useMemo(
    () =>
      allProjects.flatMap((game) =>
        game.screenshots.map((shot, idx) => ({
          game,
          shot,
          idx,
        })),
      ),
    [allProjects],
  )

  // Scroll progress, sticky shadow & subtle hero parallax
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollProg(max > 0 ? y / max : 0)
      setScrolled(y > 12)
      if (!reduced && heroArtRef.current && y < 950) {
        heroArtRef.current.style.setProperty('--py', `${(y * -0.09).toFixed(1)}px`)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-reveal animation for cards & headings
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv'))
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [activeFilter])

  // Close mobile menu on Escape or outside click
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onClick = (e) => {
      if (navRef.current && !e.composedPath().includes(navRef.current)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightbox) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.game.screenshots.length } : null,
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
      // Clipboard blocked fallback
    }
  }

  const copyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(''), 1500)
    } catch {
      // Clipboard blocked fallback
    }
  }

  const stepCarousel = (dir) => {
    if (!carouselRef.current) return
    carouselRef.current.scrollBy({ left: dir * 440, behavior: 'smooth' })
  }

  const careerRoles = EXPERIENCE_TIMELINE.filter((item) => item.period !== 'Education')
  const educationEntry = EXPERIENCE_TIMELINE.find((item) => item.period === 'Education')

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        className="scroll-progress no-print"
        style={{ transform: `scaleX(${scrollProg})` }}
        aria-hidden="true"
      />

      {/* Sticky Glass Navigation */}
      <nav ref={navRef} className={`topnav no-print ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'open' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-monogram">DP</span>
            <span className="brand-label">
              Divyang <span>Parmar</span>
            </span>
          </a>

          <div id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#work" onClick={() => setMenuOpen(false)}>Shipped Work</a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>Screens Gallery</a>
            <a href="#disciplines" onClick={() => setMenuOpen(false)}>Disciplines</a>
            <a href="#pipeline" onClick={() => setMenuOpen(false)}>AI Workflow</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-sm btn-ghost no-mobile-sm"
              onClick={() => window.print()}
              title="Save portfolio as PDF"
            >
              <Printer size={14} />
              Save PDF
            </button>
            <a
              href={ARTIST_PROFILE.cvPath}
              download="Divyang_Parmar_CV_2026.pdf"
              className="btn btn-sm btn-primary"
            >
              <Download size={14} />
              Download CV
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="nav-links"
              onClick={(e) => {
                e.stopPropagation()
                setMenuOpen((o) => !o)
              }}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Band */}
      <header id="top" className="band hero-band hasfx">
        <FloatingGameMotifs seed={7} dark={false} />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker-name">
              <b>DIVYANG</b> PARMAR
            </div>
            <div className="role-pill">
              <span className="live-dot" />
              <span>{ARTIST_PROFILE.title} · {ARTIST_PROFILE.subtitle}</span>
            </div>
            <h1 className="hero-h1">
              2D Game Art Built for <span className="accent-gradient">Live Mobile Hits.</span>
            </h1>
            <p className="lead">{ARTIST_PROFILE.summary}</p>

            <div className="hero-cta">
              <a href="#work" className="btn btn-primary">
                <Palette size={16} />
                Explore Shipped Games
              </a>
              <a
                href={ARTIST_PROFILE.cvPath}
                download="Divyang_Parmar_CV_2026.pdf"
                className="btn btn-ghost"
              >
                <Download size={16} />
                Download CV (PDF)
              </a>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => copyText(ARTIST_PROFILE.email, 'hero-email')}
              >
                {copiedField === 'hero-email' ? <Check size={16} /> : <Mail size={16} />}
                {copiedField === 'hero-email' ? 'Email Copied!' : ARTIST_PROFILE.email}
              </button>
            </div>
          </div>

          {/* Right: Layered Floating Game Artwork Collage */}
          <div className="hero-stage" ref={heroArtRef}>
            <div className="orbit-outer" aria-hidden="true" />
            <div className="orbit-inner" aria-hidden="true" />

            <button
              type="button"
              className="hero-card-float card-left"
              onClick={() => setLightbox({ game: SHIPPED_GAMES[1], index: 0 })}
              title="Inspect Find The Pigeon artwork"
            >
              <img src={SHIPPED_GAMES[1].screenshots[0].src} alt={SHIPPED_GAMES[1].title} />
            </button>

            <button
              type="button"
              className="hero-card-float card-right"
              onClick={() => setLightbox({ game: SHIPPED_GAMES[2], index: 0 })}
              title="Inspect Tricky Puzzle artwork"
            >
              <img src={SHIPPED_GAMES[2].screenshots[0].src} alt={SHIPPED_GAMES[2].title} />
            </button>

            <button
              type="button"
              className="hero-card-float card-center"
              onClick={() => setLightbox({ game: SHIPPED_GAMES[0], index: 0 })}
              title="Inspect Baby Pig Care artwork"
            >
              <img src={SHIPPED_GAMES[0].screenshots[0].src} alt={SHIPPED_GAMES[0].title} />
            </button>

            <div className="hero-badges-dock">
              <div className="hero-stat-chip">
                <b>200+</b>
                <span>
                  Levels, scenes &amp;
                  <br />
                  mini-game screens
                </span>
              </div>

              <div className="hero-location-chip">
                <MapPin size={14} />
                <span>{ARTIST_PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Deep Plum Stats Band */}
      <section className="band stats-band">
        <div className="wrap stats-grid">
          {ARTIST_PROFILE.highlights.map((stat) => (
            <div key={stat.label} className="stat-item rv">
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Shipped Games: Overview Strip + Deep-Dive Case Studies */}
      <section id="work" className="band">
        <div className="wrap">
          <div className="section-head rv">
            <div>
              <div className="eyebrow">Shipped Google Play Portfolio</div>
              <h2>Recent Games I Created Art For</h2>
              <p className="lead">
                Live mobile titles published with {SHIPPED_GAMES[0].studio} on Google Play—covering characters, scenes, UI/UX, mini-games, and store key art.
              </p>
            </div>
          </div>

          {/* Friend-style 3-Card Quick Overview Grid */}
          <div className="overview-grid">
            {SHIPPED_GAMES.map((game) => (
              <div key={game.id} className="overview-card rv">
                <button
                  type="button"
                  className="overview-cover"
                  onClick={() => setLightbox({ game, index: 0 })}
                  aria-label={`Preview ${game.title}`}
                >
                  <span className="overview-genre">{game.categoryBadge}</span>
                  <img src={game.screenshots[0].src} alt={`${game.title} screenshot`} />
                </button>
                <div className="overview-body">
                  <img src={game.icon} alt={`${game.title} icon`} className="overview-app-icon" />
                  <h3>{game.title}</h3>
                  <div className="overview-meta">
                    {game.studio} · {game.category}
                  </div>
                  <div className="overview-metrics">
                    <span>
                      <b>{game.downloads}</b> downloads
                    </span>
                    {game.rating && (
                      <span className="star-metric">
                        <b>{game.rating.replace('★', '')}</b> <i>★</i>
                      </span>
                    )}
                  </div>
                  <div className="overview-links">
                    <a href={`#game-${game.id}`} className="link-inline">
                      Art Breakdown <ArrowUpRight size={14} />
                    </a>
                    <a href={game.playUrl} target="_blank" rel="noreferrer" className="link-inline muted">
                      Play Store <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ongoing Project Spotlight Banner */}
          {ONGOING_PROJECTS.map((project) => (
            <div key={project.id} className="ongoing-spotlight rv">
              <div className="ongoing-copy">
                <div className="badge-row">
                  <span className="pill-badge ongoing">
                    <span className="ongoing-dot" />
                    Ongoing Project
                  </span>
                  <span className="pill-badge">{project.genre}</span>
                  <span className="pill-badge">{project.downloads}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
                <div className="ongoing-actions">
                  <a
                    href={project.playUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={14} />
                    {project.ctaLabel}
                  </a>
                  <a href={`#game-${project.id}`} className="btn btn-ghost btn-sm">
                    Inspect Art &amp; Assets
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="ongoing-preview-btn"
                onClick={() => setLightbox({ game: project, index: 0 })}
                aria-label={`Preview ${project.title}`}
              >
                <img src={project.screenshots[0].src} alt={project.title} />
                <span className="zoom-pill">
                  <Maximize2 size={12} />
                  {project.screenshots.length} Asset Screens
                </span>
              </button>
            </div>
          ))}

          {/* Deep-Dive Art Breakdowns with Discipline Filters */}
          <div className="breakdown-header rv">
            <div>
              <h3>Detailed Art &amp; UI Case Studies</h3>
              <p>Filter by discipline, inspect screens inside the device frame, or copy exact game palette hex codes.</p>
            </div>
            <div className="filter-bar" role="group" aria-label="Filter games by art discipline">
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

          <div className="cases-stack">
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

      {/* Interactive Screens & Key Art Carousel Gallery */}
      <section id="gallery" className="band tint-band hasfx">
        <FloatingGameMotifs seed={19} dark={false} />
        <div className="wrap">
          <div className="gallery-top rv">
            <div>
              <div className="eyebrow">All {allScreens.length} Production Screens</div>
              <h2>Game Screens &amp; UI Gallery</h2>
              <p className="lead">
                Scroll across live in-game screens, HUDs, scenes, and store art—click any phone frame to open the fullscreen inspector.
              </p>
            </div>
            <div className="carousel-controls no-print">
              <button type="button" onClick={() => stepCarousel(-1)} aria-label="Scroll screens left">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => stepCarousel(1)} aria-label="Scroll screens right">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="phones-rail"
            tabIndex={0}
            aria-label="Scrollable game screens gallery"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') stepCarousel(1)
              if (e.key === 'ArrowLeft') stepCarousel(-1)
            }}
          >
            {allScreens.map(({ game, shot, idx }) => (
              <figure
                key={`${game.id}-${shot.src}`}
                className={`phone-card ${game.mediaWide ? 'wide' : ''}`}
              >
                <button
                  type="button"
                  className="phone-shell-btn"
                  onClick={() => setLightbox({ game, index: idx })}
                  aria-label={`Inspect ${game.title}: ${shot.label}`}
                >
                  <div className={`phone-shell ${game.mediaWide ? 'wide' : ''} ${game.mediaWide && !shot.isCover ? 'sheet' : ''}`}>
                    <img src={shot.src} alt={`${game.title}: ${shot.label}`} />
                  </div>
                </button>
                <figcaption>
                  <b>{shot.label}</b>
                  <span>
                    {game.title} · {shot.focus}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* What I Craft / Disciplines 6-Card Grid */}
      <section id="disciplines" className="band">
        <div className="wrap">
          <div className="section-head rv">
            <div>
              <div className="eyebrow">Core Capabilities</div>
              <h2>What I Craft</h2>
              <p className="lead">
                End-to-end 2D game art production built for casual, kids, hidden-object, and puzzle mobile studios.
              </p>
            </div>
          </div>

          <div className="craft-grid">
            {CRAFT_DISCIPLINES.map(({ title, desc, Icon }) => (
              <div key={title} className="craft-card rv">
                <div className="craft-icon">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Assisted Workflow & Production Pipeline */}
      <section id="pipeline" className="band tint-band">
        <div className="wrap">
          <div className="ai-split rv">
            <div>
              <div className="eyebrow">Speed + Hand-Refined Polish</div>
              <h2>An AI-Assisted 2D Art Pipeline</h2>
              <p className="lead">
                I combine modern AI workflows with hand-painted Photoshop and Illustrator craftsmanship so every game asset stays crisp, cohesive, and production-ready.
              </p>
              <div className="pill-row">
                <span>Rapid Silhouette Exploration</span>
                <span>Layered PSD &amp; Vector Polish</span>
                <span>High-Volume 100+ Level Consistency</span>
              </div>
            </div>

            <div className="pipeline-cards-col">
              {PIPELINE_STEPS.map((item) => (
                <div key={item.step} className="stage-card">
                  <div className="stage-badge">STAGE {item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="chip-cloud">
                    {item.tools.map((tool) => (
                      <span key={tool} className="soft-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="stack-grid rv">
            {TOOL_STACK.map((group) => (
              <div key={group.category} className="stack-card">
                <h4>
                  <Layers size={15} />
                  {group.category}
                </h4>
                <div className="chip-cloud">
                  {group.items.map((tool) => (
                    <span key={tool} className="soft-chip highlight">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline + 3-Card Foundation Strip */}
      <section id="experience" className="band">
        <div className="wrap">
          <div className="section-head rv">
            <div>
              <div className="eyebrow">Career &amp; Background</div>
              <h2>Experience</h2>
              <p className="lead">
                {ARTIST_PROFILE.experienceYears} of hands-on mobile game art and visual design production in Ahmedabad.
              </p>
            </div>
          </div>

          <div className="timeline">
            {careerRoles.map((entry, idx) => (
              <div key={entry.role} className={`tl-item rv ${idx === 0 ? 'now' : ''}`}>
                <div className="tl-dot" />
                <div className="tl-card">
                  <span className="tl-when">{entry.period}</span>
                  <h3>{entry.role}</h3>
                  <div className="tl-company">{entry.company}</div>
                  <ul>
                    {entry.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="foundation-grid rv">
            {educationEntry && (
              <div className="foundation-card">
                <h3>Education</h3>
                <p className="edu-title">{educationEntry.role}</p>
                <p className="edu-sub">{educationEntry.company}</p>
                <p className="edu-note">{educationEntry.points[0]}</p>
              </div>
            )}

            <div className="foundation-card">
              <h3>Core Software</h3>
              <div className="chip-cloud">
                <span>Adobe Photoshop</span>
                <span>Adobe Illustrator</span>
                <span>Game UI / HUD</span>
                <span>Basic After Effects</span>
              </div>
            </div>

            <div className="foundation-card">
              <h3>AI Stack &amp; Languages</h3>
              <div className="chip-cloud">
                <span>Antigravity</span>
                <span>Copilot</span>
                <span>ChatGPT &amp; Gemini</span>
              </div>
              {educationEntry?.points[1] && (
                <p className="lang-note">{educationEntry.points[1]}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Studio Plum Contact Band */}
      <section id="contact" className="band contact-band hasfx">
        <FloatingGameMotifs seed={42} dark />
        <div className="wrap contact-grid">
          <div className="rv">
            <div className="contact-avatar" aria-hidden="true">
              DP
            </div>
            <h2>Let&apos;s Build Your Next Mobile Hit Together.</h2>
            <p className="contact-lead">
              Available immediately for Remote 2D Game Artist opportunities. Happy to complete a quick studio art test or walk through layered PSD/vector source files on a call.
            </p>
            <div className="contact-cta-row no-print">
              <a
                href={ARTIST_PROFILE.cvPath}
                download="Divyang_Parmar_CV_2026.pdf"
                className="btn btn-coral-dark"
              >
                <Download size={16} />
                Download CV (PDF)
              </a>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => window.print()}
              >
                <Printer size={16} />
                Save Portfolio PDF
              </button>
            </div>
          </div>

          <div className="contact-cards rv">
            <button
              type="button"
              className="contact-tile"
              onClick={() => copyText(ARTIST_PROFILE.email, 'email')}
            >
              <span>Email (Click to Copy)</span>
              <strong>
                {copiedField === 'email' ? 'Copied to Clipboard!' : ARTIST_PROFILE.email}
              </strong>
              <Copy size={17} className="tile-icon" />
            </button>

            <button
              type="button"
              className="contact-tile"
              onClick={() => copyText(ARTIST_PROFILE.phone, 'phone')}
            >
              <span>Phone / WhatsApp (Click to Copy)</span>
              <strong>
                {copiedField === 'phone' ? 'Copied to Clipboard!' : ARTIST_PROFILE.phone}
              </strong>
              <Phone size={17} className="tile-icon" />
            </button>

            <div className="contact-tile static">
              <span>Location &amp; Availability</span>
              <strong>{ARTIST_PROFILE.location}</strong>
              <MapPin size={17} className="tile-icon" />
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>
            © 2026 {ARTIST_PROFILE.name} · {ARTIST_PROFILE.title}
          </span>
          <a href="#top" className="back-top">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>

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

            <div
              className="lightbox-img-wrap"
              style={
                lightbox.game.mediaWide && !lightbox.game.screenshots[lightbox.index].isCover
                  ? { background: '#ffffff', padding: 12 }
                  : undefined
              }
            >
              <img
                src={lightbox.game.screenshots[lightbox.index].src}
                alt={lightbox.game.screenshots[lightbox.index].label}
              />
            </div>

            <div className="lightbox-info">
              <div className="lightbox-game-head">
                <img
                  src={lightbox.game.icon}
                  alt={lightbox.game.title}
                  className="lightbox-app-icon"
                />
                <div>
                  <span className="pill-badge">
                    Screen {lightbox.index + 1} of {lightbox.game.screenshots.length}
                  </span>
                  <h3>{lightbox.game.title}</h3>
                </div>
              </div>

              <div>
                <div className="focus-pill" style={{ marginBottom: 8 }}>
                  {lightbox.game.screenshots[lightbox.index].focus}
                </div>
                <h4>{lightbox.game.screenshots[lightbox.index].label}</h4>
                <p>{lightbox.game.screenshots[lightbox.index].note}</p>
              </div>

              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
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
                  className="btn btn-outline-light btn-sm"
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
                  className="btn btn-coral-dark btn-sm"
                >
                  {lightbox.game.ctaLabel || 'Google Play'}
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

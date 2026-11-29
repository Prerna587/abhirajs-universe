import { useEffect, useState } from 'react'
import './App.css'

const profile = {
  name: 'Abhiraj Kodre',
  age: 9,
  nicknames: ['Abdu', 'Kombdi'],
}

const hobbies = [
  {
    icon: '🚴',
    title: 'Cycling',
    detail: 'Ride, explore, and see where the next path goes.',
    className: 'cycling',
    number: '01',
    planet: 'Pedal planet',
  },
  {
    icon: '🎨',
    title: 'Drawing',
    detail: 'Sketchbook out, colourful ideas everywhere.',
    className: 'drawing',
    number: '02',
    planet: 'Color planet',
  },
  {
    icon: '🎮',
    title: 'Playing',
    detail: 'Pick a game and let the fun begin.',
    className: 'playing',
    number: '03',
    planet: 'Game planet',
  },
]

function Star({ className = '' }) {
  return <span aria-hidden="true" className={`star ${className}`} />
}

function SandwichArt() {
  return (
    <svg className="sandwich-art" viewBox="0 0 260 190" role="img" aria-labelledby="sandwich-title">
      <title id="sandwich-title">A tasty sandwich made with love</title>
      <ellipse cx="133" cy="163" rx="92" ry="12" fill="#6a352d" opacity=".12" />
      <path d="M36 116c3-29 43-52 94-52s91 23 94 52l-7 13H43z" fill="#f3a64f" stroke="#d87b32" strokeWidth="5" />
      <path d="M47 115c24 9 51 9 80 4 27-5 55-4 87 5l-8 15c-31-9-53-10-83-4-30 6-54 4-82-5z" fill="#83be57" />
      <path d="M48 128c26 8 50 11 78 5s55-5 84 4l-10 14c-28-8-48-9-76-3-31 7-55 2-83-7z" fill="#ef6582" />
      <path d="M44 145c29 8 54 12 82 5s54-4 86 6l-12 9H53z" fill="#ffd46a" />
      <path d="M37 112c2-30 42-53 93-53s91 23 94 53c-29 9-51 8-82 3-37-6-67-2-105-3z" fill="#ffc369" stroke="#e99540" strokeWidth="5" />
      <path d="M80 82c2-3 5-3 7 0M125 72c2-3 5-3 7 0M171 83c2-3 5-3 7 0" fill="none" stroke="#d9873d" strokeLinecap="round" strokeWidth="4" />
      <path d="M35 105c-12-2-17-12-11-20 6-7 17-5 20 4M225 103c13 0 19-9 14-17-5-8-17-7-21 1" fill="#ffd987" />
      <path d="M215 44l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ff9dcb" />
      <circle cx="52" cy="49" r="4" fill="#74dce5" />
      <circle cx="208" cy="39" r="3" fill="#f3a64f" />
    </svg>
  )
}

function RocketArt() {
  return (
    <svg className="rocket-art" viewBox="0 0 220 250" role="img" aria-labelledby="rocket-title">
      <title id="rocket-title">A rocket ready for big dreams</title>
      <defs>
        <linearGradient id="rocketBody" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#cad4ff" />
        </linearGradient>
      </defs>
      <path d="M66 158c-20 14-28 38-27 56 18-2 40-11 54-31zM151 158c20 14 28 38 27 56-18-2-40-11-54-31z" fill="#ff8fc9" />
      <path d="M109 19c-31 26-48 61-48 105v28c0 26 21 48 48 48s48-22 48-48v-28c0-44-17-79-48-105z" fill="url(#rocketBody)" stroke="#fff" strokeWidth="5" />
      <path d="M109 22c-16 16-27 35-35 57h70c-8-22-19-41-35-57z" fill="#a688ff" />
      <circle cx="109" cy="105" r="22" fill="#4a3b96" stroke="#6de9ff" strokeWidth="7" />
      <circle cx="102" cy="98" r="6" fill="#fff" opacity=".7" />
      <path d="M91 195l-11 30 29-14 29 14-11-30" fill="#ffcb68" />
      <path d="M100 199l-7 27 16-11 16 11-7-27" fill="#ff7c91" />
      <path d="M44 85l4 9 10 1-8 6 3 10-9-6-8 6 2-10-8-6 10-1z" fill="#7ce7f1" />
      <circle cx="177" cy="82" r="5" fill="#ff9bd5" />
      <circle cx="47" cy="135" r="3" fill="#fff" />
      <circle cx="175" cy="147" r="4" fill="#9f88ff" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [visitedPlanet, setVisitedPlanet] = useState('')
  const [rocketLaunch, setRocketLaunch] = useState(0)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const revealTargets = document.querySelectorAll('[data-reveal]')
    let revealObserver

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' })

      revealTargets.forEach((target) => revealObserver.observe(target))
    } else {
      revealTargets.forEach((target) => target.classList.add('is-visible'))
    }

    const starField = document.querySelector('.cosmic-grain')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationFrame = 0
    const updateParallax = () => {
      if (animationFrame) return
      animationFrame = window.requestAnimationFrame(() => {
        starField?.style.setProperty('--parallax-offset', `${Math.max(-140, window.scrollY * -0.025)}px`)
        animationFrame = 0
      })
    }

    if (!prefersReducedMotion) window.addEventListener('scroll', updateParallax, { passive: true })
    return () => {
      revealObserver?.disconnect()
      window.removeEventListener('scroll', updateParallax)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  const backToGalaxy = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="universe">
      <div className="cosmic-grain" aria-hidden="true" />
      <div className="cosmic-objects" aria-hidden="true">
        <span className="drifting-planet drifting-planet-one" />
        <span className="drifting-planet drifting-planet-two" />
        <span className="drifting-planet drifting-planet-three" />
        <span className="background-shooting-star background-shooting-star-one" />
        <span className="background-shooting-star background-shooting-star-two" />
      </div>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Abhiraj's Universe home">
          <span className="brand-orbit" aria-hidden="true">✦</span>
          <span>ABHIRAJ<span className="brand-dot">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="sr-only">{menuOpen ? 'Close navigation' : 'Open navigation'}</span>
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About me</a>
          <a href="#hobbies" onClick={closeMenu}>My hobbies</a>
          <a href="#games" onClick={closeMenu}>Games</a>
          <a href="#dreams" onClick={closeMenu}>Dreams</a>
          <a className="nav-cta" href="#fun-facts" onClick={closeMenu}>Find a fun fact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <Star className="hero-star hero-star-one" />
          <Star className="hero-star hero-star-two" />
          <Star className="hero-star hero-star-three" />
          <span className="shooting-star" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE WORLD, A BIG UNIVERSE</p>
            <h1 id="hero-title">WELCOME TO<br /><span>ABHIRAJ'S</span><br />UNIVERSE<span className="title-star">✦</span></h1>
            <p className="hero-name">{profile.name.toUpperCase()}</p>
            <p className="hero-subtitle">{profile.age} Years Old <span className="subtitle-divider">|</span> Explorer of His Own Galaxy <span aria-hidden="true">🚀</span></p>
            <p className="nickname-badge"><span aria-hidden="true">😎</span> Also known as {profile.nicknames.join(' & ')}</p>
            <p className="hero-intro">Every day is a new planet to explore. Come along and discover the hobbies, games, and little things I love!</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#about">
                <span>EXPLORE MY WORLD</span><span className="button-arrow" aria-hidden="true">↗</span>
              </a>
              <button className="button button-launch" type="button" onClick={() => setRocketLaunch((launch) => launch + 1)}>
                <span>LAUNCH MY ROCKET</span><span aria-hidden="true">🚀</span>
                {rocketLaunch > 0 && (
                  <span key={rocketLaunch} className="launch-sprite" aria-hidden="true">
                    🚀<i>✦</i><b>✧</b>
                  </span>
                )}
              </button>
            </div>
            <div className="hero-caption"><span className="caption-dot" /> TRANSMISSION FROM PLANET ABHIRAJ</div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-planet"><span /></div>
            <div className="moon moon-one" />
            <div className="moon moon-two" />
            <div className="portrait-frame">
              <img
                className="portrait-photo"
                src="/images/abhiraj.jpeg"
                alt="Abhiraj Kodre wearing pixel sunglasses and a denim jacket"
                fetchPriority="high"
                decoding="async"
              />
              <div className="portrait-label"><span className="live-dot" /> ABHIRAJ'S SPACE PORTRAIT</div>
              <div className="portrait-name">CAPTAIN ABHIRAJ <span>✦</span></div>
            </div>
            <span className="visual-spark visual-spark-one">✦</span>
            <span className="visual-spark visual-spark-two">✧</span>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {rocketLaunch > 0 ? `Rocket launch ${rocketLaunch}! Up, up, and away!` : ''}
          </span>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About me">
            <span className="scroll-line" /><span>SCROLL TO EXPLORE</span><span className="scroll-chevron">⌄</span>
          </a>
          <div className="hero-index">01 <span /> 07</div>
        </section>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title" data-reveal>
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> THE EXPLORER BEHIND THE HELMET</p>
            <h2 id="about-title">A little about <span>me.</span></h2>
            <p className="section-lede">Hi, space friend! I'm Abhiraj — curious, energetic, and always ready to turn an ordinary day into an awesome adventure.</p>
          </div>
          <div className="about-cards">
            <article className="about-card">
              <div className="card-icon age-icon" aria-hidden="true">✦</div>
              <span className="card-kicker">AGE ON EARTH</span>
              <strong>{profile.age} <span>years</span></strong>
              <p>Growing, learning, and collecting new adventures.</p>
              <span className="card-corner" aria-hidden="true">01</span>
            </article>
            <article className="about-card nickname-card">
              <div className="card-icon nickname-icon" aria-hidden="true">☺</div>
              <span className="card-kicker">MY NICKNAMES</span>
              <strong>{profile.nicknames.join(' & ')}</strong>
              <p>Two cool names my family calls me.</p>
              <span className="card-corner" aria-hidden="true">02</span>
            </article>
            <article className="about-card interests-card">
              <div className="card-icon interests-icon" aria-hidden="true">✺</div>
              <span className="card-kicker">THINGS I LOVE</span>
              <strong>Making &<br />discovering</strong>
              <p>From colourful creations to faraway galaxies.</p>
              <span className="card-corner" aria-hidden="true">03</span>
            </article>
          </div>
        </section>

        <section className="hobbies-section section-wrap" id="hobbies" aria-labelledby="hobbies-title" data-reveal>
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> FUEL FOR MY IMAGINATION</p>
              <h2 id="hobbies-title">Things I love <span>doing.</span></h2>
            </div>
            <p className="section-lede">The best adventures happen when I'm moving, making, or playing. Here's what keeps my universe spinning!</p>
          </div>
          <div className="hobby-grid">
            {hobbies.map((hobby) => (
              <article className={`hobby-card ${hobby.className}${visitedPlanet === hobby.title ? ' is-visited' : ''}`} key={hobby.title}>
                <span className="hobby-number">{hobby.number} / {hobby.planet.toUpperCase()}</span>
                <div className="hobby-art" aria-hidden="true"><span>{hobby.icon}</span><i /><b /></div>
                <div className="hobby-info">
                  <h3>{hobby.title}<span aria-hidden="true">↗</span></h3>
                  <p>{hobby.detail}</p>
                  <button
                    className="hobby-visit"
                    type="button"
                    aria-pressed={visitedPlanet === hobby.title}
                    onClick={() => setVisitedPlanet((current) => current === hobby.title ? '' : hobby.title)}
                  >
                    {visitedPlanet === hobby.title ? 'PLANET VISITED ✓' : 'TAP TO VISIT ↗'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="games-section section-wrap" id="games" aria-labelledby="games-title" data-reveal>
          <div className="games-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> PLAYER ONE: ABHIRAJ</p>
              <h2 id="games-title">My gaming <span>universe.</span></h2>
            </div>
            <p className="section-lede">When it's game time, the adventure level goes all the way up.</p>
          </div>
          <div className="games-grid">
            <article className="game-card gta-card">
              <div className="game-art gta-art" aria-hidden="true">
                <span className="game-sun" />
                <span className="game-palms">♧</span>
                <span className="game-city">▰ ▱ ▰</span>
                <span className="game-bike">◉</span>
                <span className="game-art-label">ADVENTURE<br />MODE</span>
              </div>
              <div className="game-details">
                <span className="game-tag"><span /> OPEN-WORLD ADVENTURE</span>
                <h3>GTA <em>VI</em></h3>
                <p>Big-city adventures and a whole world to explore.</p>
                <span className="game-card-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
            <article className="game-card fire-card">
              <div className="game-art fire-art" aria-hidden="true">
                <span className="fire-orb" />
                <span className="fire-silhouette">✦</span>
                <span className="fire-bolt">ϟ</span>
                <span className="fire-ground" />
                <span className="fire-art-label">READY<br />TO PLAY</span>
              </div>
              <div className="game-details">
                <span className="game-tag"><span /> BATTLE ROYALE</span>
                <h3>FREE <em>FIRE</em></h3>
                <p>Fast matches, brave moves, and lots of action.</p>
                <span className="game-card-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          </div>
          <p className="games-note"><span aria-hidden="true">✦</span> Original game-inspired artwork — made for this universe.</p>
        </section>

        <section className="food-section section-wrap" id="food" aria-labelledby="food-title" data-reveal>
          <div className="food-card">
            <div className="food-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> FUEL FOR THE NEXT ADVENTURE</p>
              <span className="food-kicker">ABHI'S TOP PICK</span>
              <h2 id="food-title">My favourite <span>food.</span></h2>
              <div className="food-name">Atya's Sandwich <span aria-hidden="true">♡</span></div>
              <p>Made with love by Atya, and loved by me to the very last bite. The yummiest fuel in the whole galaxy!</p>
              <div className="food-stamp"><span>100%</span><small>GALAXY<br />APPROVED</small></div>
            </div>
            <div className="food-visual">
              <div className="food-orbit" />
              <span className="food-spark food-spark-one">✦</span>
              <span className="food-spark food-spark-two">✧</span>
              <SandwichArt />
              <span className="food-note">Abhi's top pick!</span>
            </div>
          </div>
        </section>

        <section className="dreams-section section-wrap" id="dreams" aria-labelledby="dreams-title" data-reveal>
          <div className="dreams-card">
            <div className="dreams-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> THIS PART IS STILL A MYSTERY</p>
              <h2 id="dreams-title">My dreams are<br /><span>still loading...</span></h2>
              <p>Somewhere out there, a big dream is getting ready to launch. For now, I'm enjoying every little discovery along the way.</p>
              <div className="loading-bar" aria-label="Dreams are still loading">
                <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
              </div>
              <span className="loading-caption">GOOD THINGS TAKE TIME <span>✦</span></span>
            </div>
            <div className="dreams-visual">
              <span className="dreams-star star-a">✦</span><span className="dreams-star star-b">✧</span>
              <div className="dreams-planet" />
              <RocketArt />
              <div className="dreams-orbit" />
            </div>
            <span className="dreams-card-number">04 / THE FUTURE</span>
          </div>
        </section>

        <section className="facts-section section-wrap" id="fun-facts" aria-labelledby="facts-title" data-reveal>
          <div className="facts-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> A FEW LITTLE MYSTERIES</p>
            <h2 id="facts-title">Fun facts <span>about me.</span></h2>
            <p className="section-lede">This space is waiting for some Abhiraj-approved facts. Maybe the next one will be yours to discover!</p>
          </div>
          <div className="facts-grid">
            <article className="fact-card">
              <span className="fact-orbit" aria-hidden="true">✧</span>
              <span className="fact-index">FACT SLOT 01</span>
              <span className="fact-icon" aria-hidden="true">🪐</span>
              <h3>Something cool<br />is orbiting here.</h3>
              <p>A little fact about me will land here soon.</p>
              <span className="fact-status"><i /> WAITING TO LAND</span>
            </article>
            <article className="fact-card fact-card-pink">
              <span className="fact-orbit" aria-hidden="true">✧</span>
              <span className="fact-index">FACT SLOT 02</span>
              <span className="fact-icon" aria-hidden="true">✨</span>
              <h3>Secret of the<br />galaxy: unknown.</h3>
              <p>My next fun fact is still on its way.</p>
              <span className="fact-status"><i /> COMING SOON</span>
            </article>
            <article className="fact-card fact-card-cyan">
              <span className="fact-orbit" aria-hidden="true">✧</span>
              <span className="fact-index">FACT SLOT 03</span>
              <span className="fact-icon" aria-hidden="true">🌙</span>
              <h3>More about me<br />coming soon.</h3>
              <p>This little corner is saved for a true Abhiraj fact.</p>
              <span className="fact-status"><i /> UNDISCOVERED</span>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <button className="footer-top" type="button" onClick={backToGalaxy}><span aria-hidden="true">↑</span> BACK TO MY GALAXY</button>
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-orbit" aria-hidden="true">✦</span>
            <span>ABHIRAJ<span className="brand-dot">.</span></span>
          </a>
          <p className="footer-love">Made with <span aria-label="love">❤️</span> for Abhiraj</p>
          <p className="footer-motto">Every little explorer has a universe of their own.</p>
          <p className="footer-copyright">© ABHIRAJ'S UNIVERSE <span>·</span> KEEP LOOKING UP <span>✦</span></p>
        </div>
      </footer>
    </div>
  )
}

export default App

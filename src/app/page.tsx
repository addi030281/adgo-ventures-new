const ventures = [
  {
    number: "01",
    name: "Ideas into impact",
    detail: "We look beyond the obvious, backing ambition with imagination and intent.",
    className: "venture-card--one",
    tag: "VISION",
  },
  {
    number: "02",
    name: "Built for momentum",
    detail: "We bring people, perspective and possibility together to move forward.",
    className: "venture-card--two",
    tag: "MOMENTUM",
  },
  {
    number: "03",
    name: "Progress, together",
    detail: "We believe the most meaningful futures are created side by side.",
    className: "venture-card--three",
    tag: "PEOPLE",
  },
];

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="ADGO Ventures home">
      <span className="brand-symbol" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">
        <strong>ADGO</strong>
        <small>VENTURES</small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#approach">Our approach</a>
          <a href="#ventures">The vision</a>
          <a href="#connect">Connect</a>
        </nav>
        <a className="header-cta" href="#connect">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-sky" aria-hidden="true">
          <div className="sky-glow" />
          <div className="cloud cloud--one" />
          <div className="cloud cloud--two" />
          <div className="cloud cloud--three" />
          <div className="sun-halo" />
          <div className="aircraft">
            <svg viewBox="0 0 260 90" role="presentation">
              <path d="M8 47 105 38 151 5 166 7 151 39 224 33 250 41 224 49 151 48 166 79 151 82 105 51 8 51Z" />
            </svg>
          </div>
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-overline"><span /> A DIFFERENT WAY FORWARD</div>
          <div className="hero-emblem" aria-label="ADGO Ventures">
            <div className="emblem-ring">
              <div className="emblem-mark"><i /><i /><i /></div>
              <span className="emblem-adgo">ADGO</span>
              <span className="emblem-ventures">VENTURES</span>
            </div>
          </div>
          <h1 id="hero-title">Building what<br /><em>moves tomorrow.</em></h1>
          <p className="hero-copy">
            We bring bold thinking and human ambition together to turn possibility into progress.
          </p>
          <a className="hero-link" href="#approach">
            Discover our vision <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-footer">
          <span>INDEPENDENT THINKING. COLLECTIVE PROGRESS.</span>
          <span className="hero-scroll">SCROLL TO EXPLORE <i /></span>
          <span>01 — 03</span>
        </div>
      </section>

      <section className="intro-section" id="approach">
        <div className="section-kicker"><span>01</span> / THE ADGO PERSPECTIVE</div>
        <div className="intro-grid">
          <h2>Big ideas deserve<br /><em>bold beginnings.</em></h2>
          <div className="intro-body">
            <p className="intro-lead">
              The future is not something we wait for. It is something we make — with curiosity,
              courage and the right people beside us.
            </p>
            <p>
              ADGO Ventures is driven by the belief that meaningful progress starts when
              different perspectives meet a shared sense of purpose. We see opportunity in
              possibility, and potential in people.
            </p>
            <a className="text-link" href="#connect">Get to know us <span>↗</span></a>
          </div>
        </div>
        <div className="gold-line" />
      </section>

      <section className="vision-section" id="ventures">
        <div className="vision-heading">
          <div className="section-kicker section-kicker--light"><span>02</span> / WHAT MOVES US</div>
          <h2>Made of <em>possibility.</em></h2>
          <p>Three beliefs. One direction: forward.</p>
        </div>
        <div className="venture-grid">
          {ventures.map((venture) => (
            <article className={`venture-card ${venture.className}`} key={venture.number}>
              <div className="card-topline"><span>{venture.number}</span><span>{venture.tag}</span></div>
              <div className="card-orbit" aria-hidden="true"><i /><i /><i /></div>
              <div className="card-copy">
                <h3>{venture.name}</h3>
                <p>{venture.detail}</p>
              </div>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section" id="connect">
        <div className="closing-orb" aria-hidden="true" />
        <div className="section-kicker"><span>03</span> / THE NEXT CHAPTER</div>
        <h2>There&apos;s more<br />to <em>make possible.</em></h2>
        <p>Have a bold idea, a new perspective or a future worth building?</p>
        <a className="closing-cta" href="mailto:hello@adgoventures.com">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <BrandMark />
        <span>© {new Date().getFullYear()} ADGO VENTURES. ALL RIGHTS RESERVED.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
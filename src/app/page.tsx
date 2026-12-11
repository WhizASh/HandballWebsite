import StandballCourtMotion from '@/components/StandballCourtMotion';
import SbfiInquiryForm from '@/components/SbfiInquiryForm';

export default function HomePage() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top">
            <span className="mark" data-mark="slash" aria-hidden="true" />
            Standball
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#how-to-play">
                How it plays
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#match-reel">
                Match reel
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#rules">
                Safety &amp; rules
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#origin">
                Origin
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#how-to-play">
              Explore the rules
            </a>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section
          className="hero hero--photo"
          data-enter=""
          data-calm="left"
          aria-labelledby="hero-h"
        >
          <img
            className="hero__bg"
            src="/photos/photo-f66193667-1280.jpg"
            width={1280}
            height={823}
            alt="Sunlit outdoor red synthetic court lines and open green playing field under a clear blue sky"
            data-source="stand-in"
            style={{
              ['--ly-pos' as string]: '60% 55%',
              ['--ly-pos-phone' as string]: '65% 50%',
            }}
            fetchPriority="high"
          />
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h">Standball, reaction sport</h1>
                <p className="hero__lead">
                  Structured in 2008 in Bilaspur, India. Two teams play hands-only in alternating phases under referee authority.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#how-to-play">
                    Explore the rules
                  </a>
                  <a className="btn btn--secondary" href="#match-reel">
                    Watch match reel
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section ground-surface"
          id="how-to-play"
          aria-labelledby="play-h"
        >
          <StandballCourtMotion />
        </section>

        <section
          className="section statement"
          id="philosophy"
          data-moment="word-highlight"
          aria-label="Philosophy of play"
        >
          <div className="wrap statement__wrap">
            <p className="t-label muted">Philosophy of play</p>
            <p className="mo-wh__text">
              Standball rewards control over power, coordination over chaos, and team strategy over individual dominance. Every phase demands anticipation and composure because{' '}
              <strong>pressure</strong> belongs on court without violence.
            </p>
            <ul className="philosophy-pillars">
              <li>
                <span className="philosophy-pillars__num">01</span>
                <p>Controlled hand throws replace brute force inside regulated target zones.</p>
              </li>
              <li>
                <span className="philosophy-pillars__num">02</span>
                <p>Synchronized team spacing holds discipline through every offensive and defensive transition.</p>
              </li>
              <li>
                <span className="philosophy-pillars__num">03</span>
                <p>Distinct from dodgeball and handball, every match trains structured reaction under pressure.</p>
              </li>
            </ul>
          </div>
        </section>

        <section
          className="section ground-surface"
          id="match-reel"
          aria-labelledby="reel-h"
        >
          <div className="wrap grid grid--middle">
            <div className="span-5">
              <div className="section-head">
                <h2 id="reel-h">Standball match reel and rules</h2>
                <p>
                  Watch the full hands-only match breakdown from opening alignment to final referee ruling.
                </p>
              </div>
              <ul className="rows">
                <li>
                  <span className="rows__name">Hands-only play</span>
                  <p>Zero feet, zero bats, zero external gear.</p>
                </li>
                <li>
                  <span className="rows__name">Head-to-head court</span>
                  <p>Two opposing teams face across a marked area.</p>
                </li>
                <li>
                  <span className="rows__name">Alternating phases</span>
                  <p>Teams switch continuously between attack and defense.</p>
                </li>
                <li>
                  <span className="rows__name">Total team contribution</span>
                  <p>Every player executes throws and defensive reactions.</p>
                </li>
              </ul>
            </div>
            <div className="span-6 start-7">
              <div className="reel-stage">
                <video
                  className="reel-stage__video"
                  controls
                  playsInline
                  preload="none"
                  poster="/media/standball-reel-poster.jpg"
                  width={1080}
                  height={1920}
                  aria-label="Standball normal match gameplay breakdown video"
                >
                  <source src="/media/standball-reel.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section ground-inverse"
          id="rules"
          aria-labelledby="rules-h"
        >
          <div className="wrap grid grid--middle">
            <div className="span-5">
              <div className="section-head">
                <h2 id="rules-h">Standball referee rules and safety</h2>
                <p>
                  The referee governs safety and fairness, and every ruling stands final with zero appeals.
                </p>
              </div>
              <ul className="rows safety-rows">
                <li>
                  <span className="rows__name">Strict target zones</span>
                  <p>Throws target regulated areas only.</p>
                </li>
                <li>
                  <span className="rows__name">Controlled equipment</span>
                  <p>Standardized play keeps pace disciplined.</p>
                </li>
                <li>
                  <span className="rows__name">Immediate penalties</span>
                  <p>Infractions draw instant enforcement.</p>
                </li>
                <li>
                  <span className="rows__name">Zero tolerance</span>
                  <p>Misconduct ends participation on the spot.</p>
                </li>
              </ul>
            </div>
            <div className="span-6 start-7">
              <div className="media-frame">
                <img
                  src="/photos/photo-f103425809.jpg"
                  width={1280}
                  height={853}
                  alt="Focused athlete crouched in a hands-ready reaction stance on the white boundary line of an outdoor court"
                  data-source="stand-in"
                  style={{ objectPosition: '52% 45%' }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="origin" aria-labelledby="origin-h">
          <div className="wrap grid grid--middle">
            <div className="span-5">
              <div className="section-head">
                <h2 id="origin-h">Born in Bilaspur under SBFI governance</h2>
                <p>
                  Formally structured in 2008 by Mr. Hidayat Ali Ji in Bilaspur, Chhattisgarh. Standball Federation of India holds sole authority for rules, referee certification, and competitions.
                </p>
              </div>
              <dl className="rows origin-facts">
                <div className="origin-facts__row">
                  <dt className="rows__name">Founded</dt>
                  <dd className="rows__value">2008, Bilaspur, Chhattisgarh</dd>
                </div>
                <div className="origin-facts__row">
                  <dt className="rows__name">Founder</dt>
                  <dd className="rows__value">Mr. Hidayat Ali Ji</dd>
                </div>
                <div className="origin-facts__row">
                  <dt className="rows__name">Governing body</dt>
                  <dd className="rows__value">Standball Federation of India (SBFI)</dd>
                </div>
              </dl>
            </div>
            <div className="span-6 start-7">
              <div className="media-frame">
                <img
                  src="/photos/photo-f116463648-960.jpg"
                  width={960}
                  height={638}
                  alt="Indian athlete sprinting barefoot along the white boundary line of an open grass and red-track sports ground"
                  data-source="stand-in"
                  style={{ objectPosition: '50% 45%' }}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="footer closing ground-surface"
        id="contact"
        aria-labelledby="contact-h"
      >
        <div className="wrap closing__inner">
          <div className="closing__cta grid grid--middle">
            <div className="span-5 closing__lead">
              <div className="section-head">
                <h2 id="contact-h">Contact Standball Federation of India</h2>
                <p>
                  Write to SBFI in Bilaspur, Chhattisgarh for official rules, referee certification, or competition approval.
                </p>
              </div>
              <div className="btn-row">
                <a className="btn btn--primary" href="#how-to-play">
                  Explore the rules
                </a>
              </div>
              <svg
                className="sbfi-emblem"
                width={180}
                height={96}
                viewBox="0 0 180 96"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="180" height="96" rx="10" fill="#111c36" />
                <rect x="10" y="10" width="160" height="76" rx="6" fill="#1f2b4d" />
                <rect x="16" y="16" width="68" height="64" rx="3" fill="#2a3c6b" />
                <rect x="96" y="16" width="68" height="64" rx="3" fill="#2a3c6b" />
                <rect x="16" y="16" width="148" height="64" rx="3" fill="none" stroke="#ffffff" strokeWidth="1.5" />
                <line x1="90" y1="16" x2="90" y2="80" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="90" cy="48" r="14" fill="none" stroke="#ffd089" strokeWidth="1.5" />
                <path d="M48 32 Q90 22 132 46" fill="none" stroke="#f7941d" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M48 64 Q90 74 132 52" fill="none" stroke="#ffd089" strokeWidth="1.5" strokeDasharray="4 3" strokeLinecap="round" />
                <circle cx="44" cy="32" r="6" fill="#d9532f" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="44" cy="64" r="6" fill="#d9532f" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="136" cy="32" r="6" fill="#2c8c7c" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="136" cy="64" r="6" fill="#2c8c7c" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="90" cy="48" r="5" fill="#f7941d" />
                <circle cx="90" cy="48" r="2" fill="#ffd089" />
              </svg>
            </div>
            <div className="span-6 start-7">
              <SbfiInquiryForm />
            </div>
          </div>

          <div className="closing__links">
            <div className="footer__bar">
              <div className="footer__brand">
                <a className="nav__logo" href="#top">
                  <span className="mark" data-mark="slash" aria-hidden="true" />
                  Standball
                </a>
                <span className="footer__location">Bilaspur, Chhattisgarh, India</span>
              </div>
              <nav className="footer__nav-links" aria-label="Legal and credits">
                <a href="/privacy/">Privacy</a>
                <a href="/terms/">Terms</a>
                <a href="/credits/">Photo credits</a>
              </nav>
            </div>

            <div className="footer__legal">
              <span>&copy; 2026 Standball Federation of India (SBFI)</span>
              <details className="credits">
                <summary>Photographs via Wikimedia Commons</summary>
                <p>
                  Court ground by User:Miyoko Ryan (CC BY-SA 4.0); open sports ground by Liji Jinaraj (CC BY-SA 2.0); athlete reaction stance by ThoroughlyReviewed (CC BY 2.0). Full links on{' '}
                  <a href="/credits/">Photo credits</a>.
                </p>
              </details>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

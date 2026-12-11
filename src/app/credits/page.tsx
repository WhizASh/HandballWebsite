import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Image and media credits — Standball Federation of India',
  description:
    'Wikimedia Commons photograph attributions, licences, and original asset notes for the Standball Federation of India website.',
};

const PHOTO_CREDITS = [
  {
    usage: 'Hero court ground',
    photographer: 'User:Miyoko Ryan (of Sydney Japanese International School)',
    licence: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Sydney_Japanese_International_School_Official_School_ground.jpg',
  },
  {
    usage: 'Open sports ground',
    photographer: 'Liji Jinaraj',
    licence: 'CC BY-SA 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Running_Barefoot.jpg',
  },
  {
    usage: 'Athlete reaction stance',
    photographer: 'ThoroughlyReviewed',
    licence: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Man_running_track_and_field.jpg',
  },
] as const;

export default function CreditsPage() {
  return (
    <main id="top">
      <section className="section">
        <div className="wrap stack-6">
          <nav aria-label="Return">
            <Link
              href="/"
              className="subpage-back"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: 500,
                fontSize: 'var(--t-body)',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
                textDecorationColor: 'var(--line-strong)',
              }}
            >
              <span aria-hidden="true">&larr;</span>
              Back to Standball
            </Link>
          </nav>

          <div className="section-head">
            <h1>Image and media credits</h1>
            <p className="t-lead measure">
              Stand-in editorial photographs on this website are sourced from Wikimedia Commons
              under Creative Commons licences.
            </p>
          </div>

          <div className="stack-5 measure">
            <div className="stack-2">
              <h2>Stand-in photographs</h2>
              <ul className="rows">
                {PHOTO_CREDITS.map((photo) => (
                  <li key={photo.usage}>
                    <span className="rows__name">{photo.usage}</span>
                    <span className="rows__value">{photo.licence}</span>
                    <p className="t-body">
                      Photograph by {photo.photographer}.{' '}
                      <a
                        href={photo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link"
                      >
                        Wikimedia Commons source
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="stack-2">
              <h2>Original diagrams and match reel</h2>
              <p className="t-body">
                All gameplay diagrams and the Standball match reel are original assets created for
                this site from official Standball Federation of India documentation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

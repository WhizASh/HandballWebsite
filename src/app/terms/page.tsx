import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Governance and terms — Standball Federation of India',
  description:
    'Official governing authority, lineage, and recognition terms for Standball under the Standball Federation of India.',
};

export default function TermsPage() {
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
            <h1>Governance and recognition terms</h1>
            <p className="t-lead measure">
              All official Standball activities operate under the Standball Federation of India
              (SBFI). Unauthorized versions are not recognized.
            </p>
          </div>

          <div className="stack-5 measure">
            <div className="stack-2">
              <h2>Sole governing authority</h2>
              <p className="t-body">
                The Standball Federation of India (SBFI) is the sole authority governing official
                Standball across four core responsibilities:
              </p>
              <ul className="rows">
                <li>
                  <span className="rows__name">Official rules</span>
                  <span className="rows__value">SBFI sole authority</span>
                </li>
                <li>
                  <span className="rows__name">Referee certification</span>
                  <span className="rows__value">SBFI sole authority</span>
                </li>
                <li>
                  <span className="rows__name">Competition approval</span>
                  <span className="rows__value">SBFI sole authority</span>
                </li>
                <li>
                  <span className="rows__name">Disciplinary action</span>
                  <span className="rows__value">SBFI sole authority</span>
                </li>
              </ul>
            </div>

            <div className="stack-2">
              <h2>Origin and official lineage</h2>
              <p className="t-body">
                Standball was formally developed and structured in 2008 by Mr. Hidayat Ali Ji in
                Bilaspur, Chhattisgarh, India. Official recognition, governance, and evolution of
                the sport exist within this lineage.
              </p>
            </div>

            <div className="stack-2">
              <h2>Referee control and match safety</h2>
              <p className="t-body">
                Standball operates under absolute referee authority. Referee decisions are final,
                with no argument, protest, or exception. Safety is enforced through strict target
                zones, controlled equipment, immediate penalties, and zero tolerance for misconduct.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

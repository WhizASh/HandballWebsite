import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy notice — Standball Federation of India',
  description:
    'How the Standball Federation of India informational website handles visits, cookies, and email inquiries.',
};

export default function PrivacyPage() {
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
            <h1>Privacy notice</h1>
            <p className="t-lead measure">
              This static informational website for the Standball Federation of India (SBFI) does
              not collect visitor profiles or store form submissions on a web server.
            </p>
          </div>

          <div className="stack-5 measure">
            <div className="stack-2">
              <h2>No tracking cookies</h2>
              <p className="t-body">
                This site sets no advertising cookies, behavioral analytics cookies, or cross-site
                trackers. Pages are served as static files without user accounts or session
                tracking.
              </p>
            </div>

            <div className="stack-2">
              <h2>Email inquiries</h2>
              <p className="t-body">
                The inquiry form on the home page validates your input locally in the browser and
                opens a draft directly in your own email application. Nothing entered in the form is
                stored by this website; any message is sent only if you choose to send it from your
                email client.
              </p>
            </div>

            <div className="stack-2">
              <h2>External links</h2>
              <p className="t-body">
                Attribution links on the credits page point to Wikimedia Commons, which is governed
                by its own privacy policy and terms of use.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

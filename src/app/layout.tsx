import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  title: 'Standball — Official Indian Reaction Sport | SBFI',
  description:
    'Official website of Standball, the regulated hands-only Indian reaction sport structured in 2008 by Mr. Hidayat Ali Ji in Bilaspur, Chhattisgarh and governed by the Standball Federation of India (SBFI).',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    type: 'website',
    title: 'Standball — Official Indian Reaction Sport | SBFI',
    description:
      'Structured in 2008 in Bilaspur, Chhattisgarh. Two opposing teams compete hands-only through alternating offensive and defensive phases under absolute referee authority.',
    images: [{ url: '/share.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Standball — Official Indian Reaction Sport | SBFI',
    description:
      'Structured in 2008 in Bilaspur, Chhattisgarh. Regulated hands-only Indian reaction sport governed by Standball Federation of India (SBFI).',
    images: ['/share.jpg'],
  },
  other: {
    'page-type': 'software',
    'site-kind': 'gaming',
  },
};

const ENTRANCE_GUARD_SCRIPT = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);}document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);`;

const DESIGN_TOKENS_CSS = `:root {
  --p-bg: #ffffff; --p-surface: #f4f4f2; --p-ink: #1f2b4d; --p-muted: #646b81;
  --p-accent: #f7941d; --p-accent-ink: #1f2b4d; --p-action: #f7941d; --p-action-ink: #1f2b4d;
  --p-inv-bg: #05070a; --p-inv-surface: #111417; --p-inv-ink: #ffffff; --p-inv-muted: #939597;
  --p-inv-accent: #f7941d; --p-inv-accent-ink: #1f2b4d; --p-inv-action: #f7941d; --p-inv-action-ink: #1f2b4d;
  --font-display: "Anybody", system-ui, sans-serif;
  --font-text: "Onest", system-ui, sans-serif;
  --font-mono: "Martian Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.02em;
  --display-tracking-xl: -0.03em;
  --display-stretch: 115%;
  --ly-scale: 0.86;
}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..600&family=Onest:wght@400..600&family=Martian+Mono:wght@400..500&display=swap"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: DESIGN_TOKENS_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: ENTRANCE_GUARD_SCRIPT }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body>
        {children}
        <script type="module" src="/assets/system.js" />
        <script type="module" src="/assets/motion/motion.js" />
        <script type="module" src="/assets/layout/layout.js" />
        <script type="module" src="/assets/moments/moments.js" />
      </body>
    </html>
  );
}

import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';

/**
 * Shell for the standalone legal pages (privacy, terms). It keeps the site's
 * chrome but uses a trimmed header: the homepage header's in-page anchors
 * (#what, #faq …) don't exist here, so the logo links home and the only action
 * is Book a demo. The real Footer is reused unchanged.
 */
export function LegalDoc({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return <div className="sx"><div className="page">
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" aria-label="Sutur home"><img className="nav-brand" src="/brand/sutur-wordmark-deep.webp" width={265} height={96} alt="Sutur" /></Link>
        <Link className="btn nav-cta" href="/#book">Book a demo</Link>
      </div>
    </header>
    <main className="legal">
      <div className="wrap">
        <div className="legal-head">
          <p className="label"><b>Legal</b> {title}</p>
          <h1 className="h-section">{title}</h1>
          <p className="legal-meta">Last updated {updated}</p>
        </div>
        <div className="legal-body">{children}</div>
      </div>
    </main>
    <Footer />
  </div></div>;
}

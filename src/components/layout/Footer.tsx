import Link from 'next/link';
import { SUPPORT_PHONES, telHref } from '../../lib/contact';
export function Footer() { return (
<footer className="foot">
<div className="wrap">
<div className="foot-top">
<h2 className="foot-claim">Sutur does the <span className="nowrap">work<span className="dot">.</span></span> <em>You approve what <span className="nowrap">matters<span className="dot">.</span></span></em></h2>
</div>
<div className="foot-grid">
<div className="foot-brand">
<img loading="lazy" decoding="async" src="/brand/sutur-wordmark-soft.webp" width={265} height={96} alt="Sutur" />
<span>Sutur is the AI assistant that connects to your business and does the work, with you in control.</span>
</div>
<nav className="foot-col" aria-label="Product">
<h3>Product</h3>
<a href="#what">What Sutur does</a>
<a href="#teams">Use cases</a>
<a href="#control">Control</a>
<a href="#start">How you start</a>
<a href="#faq">FAQ</a>
</nav>
<nav className="foot-col" aria-label="Company">
<h3>Company</h3>
<a href="#book">Book a demo</a>
{SUPPORT_PHONES.map((phone) => <a key={phone} className="nowrap" href={telHref(phone)}>{phone}</a>)}
</nav>
</div>
<div className="foot-base"><span>© 2026 Sutur. All rights reserved.</span><span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/support">Support</Link> · <Link href="/delete-account">Delete account</Link></span><span>Made by Sutur Inc.</span></div>
</div>
</footer>
); }

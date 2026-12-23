export function Footer({ home = '' }: { home?: string }) { return (
<footer className="foot">
<div className="wrap">
<div className="foot-top">
<h2 className="foot-claim">Rafic does the <span className="nowrap">work<span className="dot">.</span></span> <em>You approve what <span className="nowrap">matters<span className="dot">.</span></span></em></h2>
</div>
<div className="foot-grid">
<div className="foot-brand">
<img loading="lazy" decoding="async" src="/brand/sutur-wordmark-soft.webp" width={265} height={96} alt="Sutur" />
<span>Sutur builds Rafic, the AI assistant that connects to your business and does the work, with you in control.</span>
</div>
<nav className="foot-col" aria-label="Product">
<h3>Product</h3>
<a href={`${home}#what`}>What Rafic does</a>
<a href={`${home}#teams`}>Use cases</a>
<a href={`${home}#control`}>Control</a>
<a href={`${home}#start`}>How you start</a>
<a href={`${home}#faq`}>FAQ</a>
</nav>
<nav className="foot-col" aria-label="Company">
<h3>Company</h3>
<a href={`${home}#book`}>Book a demo</a>
<a href="tel:+9613230063">+961 3 230 063</a>
</nav>
</div>
<div className="foot-base"><span>© 2026 Sutur. All rights reserved.</span><span>Rafic is a Sutur product.</span></div>
</div>
</footer>
); }

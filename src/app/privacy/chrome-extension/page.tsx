import type { Metadata } from 'next';
import { Footer } from '../../../components/layout/Footer';
import { Header } from '../../../components/layout/Header';
import { SectionShell } from '../../../components/layout/SectionShell';
import styles from './page.module.css';

// Change this with every change to the policy text. First publication: the day the page is merged.
const EFFECTIVE = { iso: '2026-12-23', label: '23 December 2026' };
const EMAIL = 'privacy@sutur.ai';

const title = 'Sutur Chrome extension: Privacy Policy';
const description = 'What the Sutur extension for Google Chrome handles, where that data goes, how long it is kept and what you can do about it.';
const path = '/privacy/chrome-extension/';
// The site artwork, as in layout.tsx, which may not export it: a page's openGraph and twitter replace the layout's whole object.
const images = [{ url: '/og.jpg', type: 'image/jpeg', width: 1200, height: 630, alt: 'Rafic by Sutur: Rafic does the work. You approve what matters.' }];
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: 'Sutur', title, description, url: path, images },
  twitter: { card: 'summary_large_image', title, description, images },
};

const handled: [string, string][] = [
  ['Page content: text and structure, screenshots, and the results of scripts run in the page. A signed-in page can show personal, financial, health, sign-in or message data.', 'So the agent can read the page and do your task'],
  ['What the agent types, clicks and uploads into the page', 'To act in the page on your instruction'],
  ['Page addresses, titles, page events, and information about network responses', 'So the agent knows where it is and when a page has loaded'],
  ['Files that those tabs download: name, location on your computer, size, type, address and state', 'So the agent can use, cancel or remove the download'],
  ['A random identifier for your Chrome profile and the extension’s version', 'So the app knows which Chrome profile it is connected to'],
];

function Mail() {
  return <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
}

export default function ExtensionPrivacy() {
  return <div className="sx"><div className="page">
    <Header home="/" />
    <main>
      <SectionShell id="top" className={`wrap ${styles.page}`}>
        <article className={styles.text}>
          <h1>Sutur Chrome extension: Privacy Policy</h1>
          <p>Effective <time dateTime={EFFECTIVE.iso}>{EFFECTIVE.label}</time></p>
          <p>This policy covers the <strong>Sutur</strong> extension for Google Chrome, made by Sutur Inc. (&ldquo;Sutur&rdquo;, &ldquo;we&rdquo;). The extension lets your Sutur agent work in web pages in your Chrome. It works only together with the Sutur desktop app and a Sutur account from your organisation.</p>
          <p>The extension asks you to agree before it connects to the app or reads any page.</p>

          <h2>What the extension handles</h2>
          <p>The agent works only in the tabs of the tab group named &ldquo;Sutur&rdquo;, and in windows those tabs open. If you drag one of your tabs into that group, the agent can use it. For those tabs, the extension handles:</p>
          <table className={styles.table}>
            <thead><tr><th scope="col">Data</th><th scope="col">Why</th></tr></thead>
            <tbody>{handled.map(([data, why]) => <tr key={data}><td>{data}</td><td>{why}</td></tr>)}</tbody>
          </table>
          <p>The extension does not read your browsing history database, your saved passwords or your bookmarks. It does not use Chrome&rsquo;s cookie functions. A script run in an agent tab can read what any script on that page can read.</p>
          <p>Chrome tells the extension about your other tabs and downloads, because it needs to know which ones belong to the agent. The extension does not send their content or addresses anywhere, with one exception: if you download from the same address at about the same time as the agent, your download&rsquo;s address and its file path on your computer can be sent, and your file can be removed. A download that does not come from an agent tab is otherwise held in memory for up to 10 seconds, then dropped.</p>

          <h2>Where the data goes</h2>
          <ol>
            <li><strong>The Sutur desktop app</strong> on your computer. This is the extension&rsquo;s only connection. The extension makes no network requests of its own.</li>
            <li><strong>Your organisation&rsquo;s Sutur agent.</strong> The app sends the data to the agent on a hosted server. The server is run by Sutur with a hosting provider, or by your organisation.</li>
            <li><strong>Your agent&rsquo;s AI model provider</strong> processes it to answer you. Depending on your setup, this is your own AI account, your organisation&rsquo;s, or one that Sutur supplies. With your own or your organisation&rsquo;s account, that provider&rsquo;s terms and privacy policy apply.</li>
            <li><strong>Command safety check:</strong> where it is on, an automatic check can read some actions before the agent takes them. The check only decides whether the agent may go ahead, must ask you first, or must not do it. The provider of that check can receive an action, with its details, and your recent messages in that chat, or the instruction you approved for a scheduled job. It can also receive your rules for what the agent may do and, where a rule names another person, that person&rsquo;s recent messages. This holds whichever AI account you use.</li>
            <li>Other services the agent works with on your instruction, and authorities when the law requires it.</li>
          </ol>

          <h2>How we use it, and what we do not do</h2>
          <p>We use this data only to do the work you ask your agent to do, to keep the service secure, to answer your support requests and to meet legal duties.</p>
          <ul>
            <li>We do not sell it.</li>
            <li>We do not use it for advertising.</li>
            <li>We do not use it to decide creditworthiness or for lending.</li>
            <li>People at Sutur do not read it unless you ask us to, it is needed for security, or the law requires it.</li>
            <li>The extension contains no advertising and no analytics software.</li>
          </ul>
          <p>The use of information received from Google APIs will adhere to the <a href="https://developer.chrome.com/docs/webstore/program-policies/policies">Chrome Web Store User Data Policy</a>, including the Limited Use requirements.</p>

          <h2>How long it is kept</h2>
          <ul>
            <li>In Chrome: your agreement, the profile identifier and the list of blocked addresses stay until you remove the extension. The list of agent tabs, with their addresses and titles, stays until you close Chrome. The extension does not store page content.</li>
            <li>On your organisation&rsquo;s agent: what the agent read is part of your conversation, its files and the agent&rsquo;s notes. It is kept until you or your organisation deletes it. If your organisation enables backups of its agent, copies are kept by default for 30 days off-site, plus the last 3 on the server.</li>
            <li>At AI model and other providers: under their own retention rules.</li>
          </ul>

          <h2>Your choices</h2>
          <ul>
            <li>Press <em>Not now</em> on the first-run page: the extension does not connect.</li>
            <li>Drag a tab out of the &ldquo;Sutur&rdquo; group: the agent can no longer use it.</li>
            <li>Press <em>Cancel</em> on Chrome&rsquo;s debugging bar: the agent stops.</li>
            <li>Remove the extension in <code>chrome://extensions</code> at any time.</li>
            <li>Delete your conversations or your account in the Sutur app.</li>
          </ul>
          <p>You can ask us for a copy of your data, to correct it or to delete it. Write to <Mail />. If your organisation gave you your account, we may pass the request to it.</p>

          <h2>International transfers</h2>
          <p>Sutur Inc. is a US company. Our main services run in Germany. AI providers and other recipients listed above may process data in the United States and other countries.</p>

          <h2>Changes</h2>
          <p>We post changes on this page with a new effective date. If the extension starts to handle data differently, it will tell you in the extension before it does.</p>

          <h2>Contact</h2>
          <p>Sutur Inc.<br />1755 Highway 24 East, Vittoria, ON N0E 1W0, Canada<br />Privacy: <Mail /><br />Phone: <a className="nowrap" href="tel:+15194100617">+1 519 410 0617</a> · <a className="nowrap" href="tel:+9613230063">+961 3 230 063</a></p>
        </article>
      </SectionShell>
    </main>
    <Footer home="/" />
  </div></div>;
}

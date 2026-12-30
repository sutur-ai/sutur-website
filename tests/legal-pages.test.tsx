import * as React from 'react';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import Privacy, { metadata as privacyMeta } from '../src/app/privacy/page';
import Terms, { metadata as termsMeta } from '../src/app/terms/page';
import Support, { metadata as supportMeta } from '../src/app/support/page';
import DeleteAccount, { metadata as deleteMeta } from '../src/app/delete-account/page';
import { GOOGLE_SENTENCES } from './legal-google-sentences';

vi.stubGlobal('React', React);
const EMAIL = 'privacy@sutur.ai';
const pages = [
  ['/privacy', Privacy, privacyMeta, 'Sutur Privacy Policy'],
  ['/terms', Terms, termsMeta, 'Sutur Terms of Service'],
  ['/support', Support, supportMeta, 'Sutur support'],
  ['/delete-account', DeleteAccount, deleteMeta, 'Delete your Sutur account'],
] as const;

describe.each(pages)('%s', (path, Page, metadata, heading) => {
  const markup = renderToStaticMarkup(<Page />);
  it('renders one heading, a link home and the support email', () => {
    expect(markup.match(/<h1>/g)).toHaveLength(1);
    expect(markup).toContain(`<h1>${heading}</h1>`);
    expect(markup).toContain('href="/"');
    expect(markup).toContain(`href="mailto:${EMAIL}"`);
  });
  it('is canonical at its own path', () => {
    expect(metadata.alternates?.canonical).toBe(path);
  });
  it('leaves no placeholder or private identifier in the page text', () => {
    expect(markup).not.toMatch(/\[[A-Z ]+\]/);
    expect(markup).not.toMatch(/\d{2}-\d{7}/);
    expect(markup).not.toContain('SUTUR-');
  });
});

it('gives the business address on every page', () => {
  for (const [, Page] of pages) expect(renderToStaticMarkup(<Page />)).toContain('1755 Highway 24 East, Vittoria, ON N0E 1W0, Canada');
});

it('dates the privacy policy', () => {
  expect(renderToStaticMarkup(<Privacy />)).toContain('Effective <time dateTime="2026-12-30">30 December 2026</time>');
});

it.each(pages)('%s shows both phone numbers as their own dialable links, US number first', (_path, Page) => {
  const markup = renderToStaticMarkup(<Page />);
  const us = '<a class="nowrap" href="tel:+15194100617">+1 519 410 0617</a>';
  const lebanon = '<a class="nowrap" href="tel:+9613230063">+961 3 230 063</a>';
  expect(markup).toContain(us);
  expect(markup).toContain(lebanon);
  expect(markup.indexOf(us)).toBeLessThan(markup.indexOf(lebanon));
  expect(markup.match(/href="tel:/g)).toHaveLength(2);
});

it.each(pages)('%s keeps every phone number on one line', (_path, Page) => {
  const links = renderToStaticMarkup(<Page />).match(/<a [^>]*href="tel:[^>]*>/g) ?? [];
  expect(links).toHaveLength(2);
  for (const link of links) expect(link).toMatch(/class="nowrap"/);
});

it('promises no response time on the support page', () => {
  const markup = renderToStaticMarkup(<Support />);
  expect(markup).not.toMatch(/business days?/i);
  expect(markup).not.toMatch(/we answer within/i);
});

it('tells a person to cancel a deletion by writing to support, not by replying to the confirmation email', () => {
  const markup = renderToStaticMarkup(<DeleteAccount />);
  expect(markup).not.toMatch(/reply to the confirmation/i);
  expect(markup).toContain(`To cancel before then, write to <a href="mailto:${EMAIL}">${EMAIL}</a> from the email address on your account.`);
});

it('lists on the deletion page only the steps the staff runbook performs', () => {
  const markup = renderToStaticMarkup(<DeleteAccount />);
  expect(markup).toContain('Your chats, your files and the agent’s memory of you');
  expect(markup).toContain('secrets store');
  expect(markup).not.toMatch(/staff delete the copies/i);
  expect(markup).not.toMatch(/delete the whole server/i);
  expect(markup).toContain('Our staff do not delete these when they delete your account');
});

it('says the optional backup figures are defaults, on the privacy and deletion pages', () => {
  for (const Page of [Privacy, DeleteAccount]) expect(renderToStaticMarkup(<Page />)).toMatch(/[Bb]y default,? 30 days off-site, plus the last 3 on the server/);
});

it('scopes the support page to the iPhone app', () => {
  const markup = renderToStaticMarkup(<Support />);
  expect(markup).toContain('This page describes the iPhone app.');
  expect(markup).toContain('I don’t get notifications on my iPhone.');
});

it('explains both the in-app path and the email path to deletion', () => {
  const markup = renderToStaticMarkup(<DeleteAccount />);
  expect(markup).toContain('<strong>Settings › Account › Delete account</strong>');
  expect(markup).toContain(`write to <a href="mailto:${EMAIL}">${EMAIL}</a> from the email address on your account`);
  expect(markup).toContain('<strong>within 30 days</strong>');
});

it('names the same in-app deletion path on the privacy and support pages', () => {
  for (const Page of [Privacy, Support]) expect(renderToStaticMarkup(<Page />)).toContain('<strong>Settings › Account › Delete account</strong>');
});

it('uses the name Sutur and never the old product name on any page', () => {
  for (const [, Page] of pages) expect(renderToStaticMarkup(<Page />)).not.toMatch(/rafic/i);
});

describe('privacy policy (App Store guideline 5.1.1(i))', () => {
  const text = renderToStaticMarkup(<Privacy />);
  it.each([
    'What we collect and why',
    'How we collect it',
    'How we use it',
    'Who receives your data',
    'How long we keep it',
    'Withdrawing consent and controlling your data',
    'Deleting your account',
  ])('has the section %s', (heading) => {
    expect(text).toContain(`<h2>${heading}</h2>`);
  });
  it.each(['Rooms', 'Calendar', 'Pages', 'The agent’s notes', 'Dictation and voice notes', 'Phone files', 'Connected apps', 'ChatGPT or Claude plan', 'Notification details'])('covers %s in what we collect', (feature) => {
    expect(text).toContain(feature);
  });
  it('names the third parties', () => {
    for (const name of ['OpenRouter', 'Parasail', 'DeepSeek', 'Google', 'Apple', 'Cloudflare', 'Amazon Web Services', 'Hetzner', 'OpenAI', 'Anthropic']) expect(text).toContain(name);
  });
  it('names every push, chat and connected-app recipient', () => {
    for (const name of ['Firebase Cloud Messaging', 'Browser push services', 'Mozilla', 'Discord and WhatsApp', 'Apps you connect']) expect(text).toContain(name);
    expect(text).not.toContain('with anyone else');
    expect(text).toContain('anyone other than the recipients named or described in this section');
  });
  it('claims no contract, standard or requirement it cannot cite', () => {
    expect(text).not.toContain('agree to protect it');
    expect(text).not.toContain('at least the standard');
    expect(text).not.toMatch(/We require/);
    expect(text).toContain('with zero data retention requested');
  });
  it('sends chat content to the account the agent uses', () => {
    expect(text).toContain('Who receives it depends on the AI account that your agent uses.');
    expect(text).toContain('<strong>Your own account.</strong>');
    expect(text).toContain('under your or your organisation’s own agreement with it');
    expect(text).toContain('that provider’s terms and privacy policy apply to it');
    expect(text).toContain('Sutur makes no promise about how that provider handles it.');
    expect(text).not.toMatch(/no responsibility/i);
  });
  it('names no model or version and never says content goes only to the person’s own account', () => {
    expect(text).not.toMatch(/V4\.1|Flash|Gemini 3/);
    expect(text).not.toMatch(/only to your own/i);
    expect(text).not.toMatch(/Sutur (supplies|provides) no AI/i);
  });
  it('names the route of content while no own account is in use, and no company that runs DeepSeek', () => {
    expect(text).toContain('<li><strong>Sutur’s model.</strong> Your organisation’s agent uses a model that Sutur supplies when it is not set to use an account that you or your organisation connected: before one is connected, after you remove the one in use, or when you choose Sutur’s model in Settings. Your content then goes through OpenRouter to a company that runs the model. That is a DeepSeek model, unless the agent is set to another one. Photos, screenshots and PDF pages that the agent looks at go through OpenRouter to Google, to a Google Gemini model, unless the agent is set to another one. OpenRouter and those companies handle this content under their own terms and privacy policies. The points below about voice, speech, web search and the command safety check apply here too.</li>');
    expect(text).not.toMatch(/(to|by|such as) DeepSeek\b|has connected an account/);
  });
  it('limits encryption claims to what the code shows', () => {
    expect(text).not.toContain('Data travels encrypted');
    expect(text).toContain('Our databases on Amazon Web Services are encrypted at rest.');
  });
  it('names the Android, Mac and Windows apps and says which statements cover which', () => {
    for (const name of ['the Android app', 'the Mac app', 'the Windows app', 'Keystore', '(iPhone and Android apps, for organisations that have this feature)', '(Mac and Windows apps)']) expect(text).toContain(name);
  });
  it('states Rooms voice-note retention from the organisation limits', () => {
    expect(text).toContain('The audio expires when it passes your organisation’s limit for files');
    expect(text).toContain('the transcript goes with its message when it passes the limit for messages');
  });
  it('sends only three kinds of recording to hosted transcription, whichever AI account is used', () => {
    expect(text).toContain('Only three kinds of recording go through OpenRouter, with zero data retention requested. OpenRouter passes the audio to Microsoft, ElevenLabs and Google:');
    expect(text).toContain('OpenRouter then passes the transcript text, not the recording, to a company that runs a DeepSeek model, also with zero data retention requested.');
    expect(text).not.toMatch(/Microsoft, ElevenLabs, Google and DeepSeek/);
    for (const kind of ['a voice note on a server with hosted transcription', 'dictation by a person who speaks Lebanese Arabic on such a server', 'a Rooms voice note from a person with no server of their own', 'This holds whichever AI account you use.']) expect(text).toContain(kind);
    expect(text).not.toContain('If your organisation turns on hosted transcription, or you speak');
  });
  it('names who receives the text the agent turns into speech', () => {
    expect(text).toContain('<li><strong>Speech:</strong> when the agent turns text into speech, the text goes to Microsoft’s online read-aloud service. This holds whichever AI account you use.</li>');
  });
  it('names who gets a web search for each kind of account', () => {
    expect(text).toContain('That is OpenAI if your organisation uses a ChatGPT account, and Anthropic if it uses a Claude account; otherwise it is Exa, Parallel, Firecrawl and Keenable, without your identity, except that with an xAI key the search terms go to xAI.');
  });
  it('says when a left-behind dictation clip is deleted', () => {
    expect(text).toContain('Deleted when the transcription finishes, whatever the outcome.');
    expect(text).toContain('deleted at the next dictation on that server, if it is more than 10 minutes old');
    expect(text).not.toContain('within minutes');
  });
  it('names the providers /moa reaches in Discord and WhatsApp chats', () => {
    expect(text).toContain('In some of those chats, the command /moa sends one message to several AI providers at once: OpenAI through a ChatGPT sign-in, and DeepSeek and Anthropic through an OpenRouter key. It reaches a provider only where your organisation’s agent has that sign-in or key.');
    expect(text).not.toContain('The standard setting names');
  });
  it('says what photo sorting sends, to whom, and how to turn it off', () => {
    expect(text).toContain('a small copy of each photo dated after you turned sorting on, and the names of all the albums in your list');
    expect(text).toContain('older photos, videos, hidden photos, your original files, and screenshots that your iPhone marks as screenshots.');
    expect(text).toContain('This includes pictures that you save from other apps, for example from a chat.');
    expect(text).toContain('<strong>What is sent:</strong> a small copy of each photo dated after you turned sorting on, and the names of all the albums in your list. This includes pictures that you save from other apps, for example from a chat. If you use iCloud Shared Photo Library, new photos that other people add to it can be sent too.');
    expect(text).toContain('Photos that you take at other times wait on your iPhone and are sent later, when these conditions are met.');
    expect(text).toContain('But if you withdraw your permission for AI providers, or sorting stops until you agree again, photos not sent by then, and photos that you take before sorting starts again, are never sent.');
    expect(text).toContain('we can keep your agreement, but it has no effect.');
    expect(text).toContain('no copy of the photo.');
    expect(text).toContain('our logs contain neither.');
    expect(text).toContain('<td>Photo copies and album names sent for sorting</td><td>Not saved. Held in memory only while the photo is handled.');
    expect(text).toContain('<td>Your agreement to photo sorting</td><td>Until you turn sorting off, turn it on for another iPhone, or the iPhone’s sign-in is removed.');
    expect(text).toContain('photos wait for Wi-Fi unless you turn on <strong>Use mobile data</strong>');
    expect(text).toContain('That server sends them to OpenRouter, which passes them to Google.');
    expect(text).toContain('This does not mean that nothing is ever kept.');
    expect(text).toContain('turn off <strong>Sort my new photos</strong>');
  });
  it('says how to withdraw consent to AI providers', () => {
    expect(text).toContain('<strong>Settings › Account</strong>');
    expect(text).toContain('in the iPhone app or the Android app, go to <strong>Settings › Account</strong> and withdraw your permission for that phone');
    expect(text).toContain('Sutur then stops sending new messages to AI providers from that phone, and Phone files stops lending that phone’s folders. An answer that already started, messages already waiting in a chat’s queue and your other devices are not affected. Your scheduled jobs still run, but they can’t read that phone’s folders. Your chats stay, but you can’t send from that phone until you agree again.');
    expect(text).not.toContain('your scheduled jobs and your other devices are not affected');
    expect(text).not.toContain('Sutur then sends nothing');
  });
  it('says on Android the agent reaches lent folders only while Sutur is open', () => {
    expect(text).toContain('On Android, the agent reaches the folders only while Sutur is open.');
    expect(renderToStaticMarkup(<Support />)).toContain('On Android, the agent reaches them only while Sutur is open.');
  });
  it('names both phone apps that ask for consent', () => {
    expect(text).toContain('the Sutur iPhone app and the Sutur Android app ask for your permission before your content is first sent to an AI provider, and name the providers. You can withdraw it at any time (see below).');
  });
  it('describes Phone files as a feature an organisation may have', () => {
    expect(text).toContain('for organisations that have this feature');
    expect(text).toContain('a feature your organisation may have');
  });
  it('gives the retention periods the code sets', () => {
    for (const period of ['30 days without use, and after 90 days in any case', '400 days', '7 days', 'By default, 30 days off-site, plus the last 3 on the server', 'Cleared within 25 hours', 'then erased']) expect(text).toContain(period);
  });
});

it('tells a person on the support page how to stop sending data to AI providers', () => {
  expect(renderToStaticMarkup(<Support />)).toContain('withdraw your permission for that phone');
});

it('does not tell a person on the support page that they must connect an account', () => {
  const support = renderToStaticMarkup(<Support />);
  expect(support).toContain('<p>Go to <strong>Settings</strong> in the app, add your account and follow the sign-in steps. If your agent does not start to use it, choose it under <strong>Model</strong>. To stop using it, remove the account in the same place.');
  expect(support).not.toContain('account first');
});

it('tells a person on the deletion page they can withdraw without deleting', () => {
  expect(renderToStaticMarkup(<DeleteAccount />)).toContain('without deleting your account');
});

describe('terms of service', () => {
  const text = renderToStaticMarkup(<Terms />);
  it('is dated and names the entity', () => {
    expect(text).toContain('Effective <time dateTime="2026-12-30">30 December 2026</time>');
    expect(text).toContain('<strong>Sutur Inc.</strong>');
  });
  it('is governed by Delaware law, with the mandatory-law exception kept', () => {
    expect(text).toContain('governed by the laws of the State of Delaware, USA');
    expect(text).toContain('the courts located in the State of Delaware will have jurisdiction');
    expect(text).toContain('unless a different mandatory law applies to you');
    expect(text).not.toMatch(/Ontario|Canada\W+without/);
  });
  it('does not promise approval before every action', () => {
    expect(text).not.toContain('before anything is sent, changed or deleted');
    expect(text).not.toContain('asks you to approve important actions');
    expect(text).not.toContain('acts only on the connections');
    expect(text).toContain('It does not ask before every action.');
    expect(text).toContain('your own rules decide which actions it may take without asking');
  });
  it('leaves a person’s own AI account to that provider’s terms and makes no promise for it', () => {
    expect(text).toContain('If you connect your own ChatGPT or Claude account, or your own API key from an AI provider, you are responsible for that account, and that provider’s terms and privacy policy apply to what is sent to it.');
    expect(text).toContain('Sutur makes no promise about how that provider handles it.');
    expect(text).not.toMatch(/starter|OpenRouter|DeepSeek/);
  });
  it('links to the privacy policy and the deletion page, and uses the effective date', () => {
    expect(text).toContain('href="/privacy"');
    expect(text).toContain('href="/delete-account"');
    expect(text).toContain('update the effective date at the top');
    expect(text).not.toContain('Last updated');
  });
  it('keeps the draft’s sentence that Sutur is not responsible for third-party services', () => {
    expect(text).toContain('We do not operate them. We are not responsible for those services, their availability or their content, and your use of them is governed by their own terms.');
  });
  it('has the page title Terms of Service', () => {
    expect(termsMeta.title).toBe('Terms of Service');
  });
  it('uses the privacy page contact address', () => {
    expect(text).toContain(`<a href="mailto:${EMAIL}">${EMAIL}</a>`);
    expect(text).not.toContain('hello@sutur.ai');
  });
});

describe('privacy policy: the website itself', () => {
  const text = renderToStaticMarkup(<Privacy />);
  it('has its own section and names it in the scope', () => {
    expect(text).toContain('<h2>This website (sutur.ai)</h2>');
    expect(text).toContain('A separate section covers the website at sutur.ai.');
  });
  it('says the website has no analytics, cookies or outside fonts, and keeps the pause choice on the device', () => {
    for (const claim of ['no advertising, no analytics software and no tracking software', 'Our code sets no cookies.', 'loads its fonts and images from itself', 'your browser remembers that choice on your device. That choice is not sent anywhere.']) expect(text).toContain(claim);
  });
  it('describes the booking form as passing its details to Calendly, not to a server of ours', () => {
    expect(text).toContain('does not send these details to a server of ours');
    expect(text).toContain('passes those details to Calendly');
    expect(text).toContain('first and last name, country, city, phone number and work email, and, if you choose, your company and a note');
    expect(text).toContain('under its own terms and privacy policy. The frame on our site does not show Calendly’s own cookie notice, so Calendly’s privacy policy, not this page, tells you what it stores on your device.');
    expect(text).toContain('To have your booking details corrected or deleted, write to');
  });
  it('names the host and runs no server code', () => {
    expect(text).toContain('GitHub Pages serves the website.');
    expect(text).toContain('We run no server code on the website.');
  });
  it('says Google connects through Sutur’s client or the person’s own, Microsoft through the person’s own, and ties Limited Use to Sutur’s client', () => {
    expect(text).toContain('You connect a Google account through Sutur’s own Google client, or through a Google Cloud client that you create yourself.');
    expect(text).toContain('You connect a Microsoft account through a Microsoft app registration that you create yourself.');
    expect(text).toContain('When you connect your Google account through Sutur’s own Google client, we ask Google for');
  });
});

it('says on the support and deletion pages that withdrawal is per phone and Phone files depends on the organisation', () => {
  const support = renderToStaticMarkup(<Support />);
  expect(support).toContain('In the iPhone app or the Android app, go to <strong>Settings › Account</strong> and withdraw your permission for that phone.');
  expect(support).toContain('Sutur then stops sending new messages to AI providers from that phone, and Phone files stops lending that phone’s folders. An answer that already started, messages already waiting in a chat’s queue and your other devices are not affected. Your scheduled jobs still run, but they can’t read that phone’s folders. Your chats stay, but you can’t send from that phone until you agree again.</p>');
  expect(support).not.toContain('until you agree again.</p>\n');
  expect(support).toContain('Some organisations have this feature; yours may not. On iPhone, long-press the Sutur icon and choose <strong>Phone files</strong>. On Android the same shortcut appears once your organisation has the feature.');
  expect(support).not.toContain('It asks you before it does anything that matters');
  expect(renderToStaticMarkup(<DeleteAccount />)).toContain('turn off Phone files (if your organisation has it)');
});

it('carries the Google Limited Use statement on the privacy page', () => {
  const markup = renderToStaticMarkup(<Privacy />);
  expect(markup).toContain('<a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.');
  expect(markup).toContain('Sutur’s use and transfer to any other app of information received from Google APIs will adhere to the');
});

it.each(pages)('%s links only the role mailbox', (_path, Page) => {
  const addresses = renderToStaticMarkup(<Page />).match(/mailto:[^"]+/g) ?? [];
  expect(addresses.length).toBeGreaterThan(0);
  expect(new Set(addresses)).toEqual(new Set([`mailto:${EMAIL}`]));
});

it('sends Google calendar data to the connected AI account only after a separate agreement, with training off', () => {
  const markup = renderToStaticMarkup(<Privacy />);
  expect(markup).toContain('we ask Google for the three permissions below. The sign-in also asks for your basic profile (your name, email address and profile picture), and Google shows this on its own page. Sutur does not keep this profile, and connecting Google does not sign you in to Sutur. The agent uses the three permissions only on your instructions:');
  expect(markup).toContain('Sutur shows you a separate screen and asks you to agree that your calendar events, the emails your agent sends and the Drive files you pick or it creates are sent to the AI provider behind the AI account your agent uses. That is an account that you or your organisation connected, and its provider’s terms apply to it. Google doesn’t allow this data to be used to train AI models, so we ask you to confirm that training is turned off in that account. We don’t use Google user data to train AI models. Separately, when what the command safety check reads contains calendar, email or Drive file details, we send them to OpenRouter and Parasail too, only for that check.');
  expect(markup).toContain('We don’t sell Google user data or use it for advertising, and people at Sutur don’t read it unless you ask us to, it is needed for security, or the law requires it.');
  expect(markup).not.toContain('don’t let that provider train');
  expect(markup).not.toContain('sends them only to the recipients named in this section');
});

it('never says that Sutur keeps a Google profile or signs anyone in with Google (SUTUR-1225)', () => {
  const disclaimer = 'The sign-in also asks for your basic profile (your name, email address and profile picture), and Google shows this on its own page. Sutur does not keep this profile, and connecting Google does not sign you in to Sutur.';
  const privacy = renderToStaticMarkup(<Privacy />);
  expect(privacy).toContain(disclaimer);
  for (const markup of [privacy.replace(disclaimer, ''), ...[<DeleteAccount key="d" />, <Support key="s" />, <Terms key="t" />].map((page) => renderToStaticMarkup(page))]) {
    expect(markup).not.toMatch(/profile picture|Google sign-in profile/i);
    expect(markup).not.toMatch(/(sign(s|ed)?|log(s|ged)?) (you )?in (to Sutur )?(with|through|using) (your )?Google/i);
    expect(markup).not.toMatch(/Google (gives|gave) us/i);
  }
});

// The text a reader sees: a block tag ends a sentence, an inline tag such as <strong> does not.
const googleSentences = (markup: string) => markup
  .replace(/<\/?(address|article|br|div|footer|h[1-6]|header|li|main|nav|ol|p|section|table|tbody|td|th|thead|tr|ul)\b[^>]*>/g, '\n')
  .replace(/<[^>]*>/g, '')
  .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .split(/\n|(?<=[.!?])\s+/)
  .map((sentence) => sentence.trim())
  .filter((sentence) => /google/i.test(sentence));

it.each(pages)('%s says only the pinned sentences about Google', (path, Page) => {
  expect(googleSentences(renderToStaticMarkup(<Page />))).toEqual(GOOGLE_SENTENCES[path]);
});

it('records the agreement to send Google data, keeps it until the account is deleted and lists it for deletion', () => {
  const privacy = renderToStaticMarkup(<Privacy />);
  expect(privacy).toContain('<strong>Your agreement before you connect Google</strong>: if you connect Google through Sutur’s own Google client, that you agreed to send calendar events, sent emails and picked or new Drive files to your AI account, the version of the text you saw, and when');
  expect(privacy).toContain('To show that you agreed before your Google account was connected');
  expect(privacy).toContain('<td>Your agreement before you connect Google (that you agreed, the text version and when)</td><td>Until your account is deleted</td>');
  expect(renderToStaticMarkup(<DeleteAccount />)).toContain('<li>Your record of agreeing to send calendar events, sent emails and picked or new Drive files to your AI account.</li>');
});

it('discloses the command safety check, what it receives and who receives it', () => {
  const privacy = renderToStaticMarkup(<Privacy />);
  expect(privacy).toContain('<li><strong>Command safety check:</strong> where it is on, an automatic check can read some actions before the agent takes them. On a computer you have paired, these are a command, a script, a web address or text to type and, where a rule names another person, that person’s request to read or change your files. In Discord, with or without a paired computer, these are requests to delete a message or change a role, where you have allowed that without being asked each time. The check only decides whether the agent may go ahead, must ask you first, or must not do it. It receives the action, with details such as the folder, the app or a file path, and your recent messages in that chat, or the instruction you approved for a scheduled job. It can also receive your rules for what the agent may do and, where a rule names another person, that person’s recent messages. It can contain calendar, email or Drive file details if any of these do. It goes through OpenRouter to Parasail, which runs a DeepSeek model for it. This holds whichever AI account you use.</li>');
  expect(privacy.indexOf('<strong>Command safety check:</strong>')).toBeGreaterThan(privacy.indexOf('<strong>Web search:</strong>'));
  expect(privacy.indexOf('<strong>Command safety check:</strong>')).toBeLessThan(privacy.indexOf('<strong>Apps you connect.</strong>'));
});

it('says what is kept of a command safety check and for how long', () => {
  const privacy = renderToStaticMarkup(<Privacy />);
  expect(privacy).toContain('<td>Command safety check: the short reason shown when it asks you first, kept on your organisation’s server with the request</td><td>Removed once the request has been finished for 7 days, when the server next updates its list of requests. Sooner if more than 1,024 requests are finished.</td>');
});

it.each(['privacy', 'terms', 'support', 'delete-account'])('the public source of /%s names no internal path or file', (name) => {
  const source = readFileSync(`src/app/${name}/page.tsx`, 'utf8');
  expect(source).not.toMatch(/deploy[-_/]|recipes\/|skills\/|\.(json|py|go|ya?ml|j2)\b/);
});

it.each(pages)('%s has none of the retired starter-model wording', (path, Page) => {
  const source = readFileSync(`src/app${path}/page.tsx`, 'utf8');
  for (const text of [source, renderToStaticMarkup(<Page />)]) {
    expect(text).not.toMatch(/starter/i);
    expect(text).not.toMatch(/until you connect an account/i);
    expect(text).not.toMatch(/AI provider that Sutur uses/i);
    expect(text).not.toMatch(/whose account the agent uses|choose to use your own plan/i);
  }
});

// /privacy names it, pinned above (SUTUR-3708).
it.each(pages.filter(([path]) => path !== '/privacy'))('%s names no model that Sutur supplies', (path, Page) => {
  const source = readFileSync(`src/app${path}/page.tsx`, 'utf8');
  for (const text of [source, renderToStaticMarkup(<Page />)]) {
    expect(text).not.toMatch(/Sutur[- ](supplies|supplied|provides|provided)\b[^.]*(model|AI)/i);
  }
});

describe('Google user data: Gmail sending and Drive files (SUTUR-3229)', () => {
  const privacy = renderToStaticMarkup(<Privacy />);
  const del = renderToStaticMarkup(<DeleteAccount />);

  it('lists sent email and Drive files in what we collect', () => {
    expect(privacy).toContain('<strong>Email your agent sends with Gmail</strong>');
    expect(privacy).toContain('<strong>Google Drive files</strong>');
  });

  it('says Gmail is send only, and what the agent does before a send', () => {
    expect(privacy).toContain('<strong>Gmail, sending only.</strong>');
    expect(privacy).toContain('This permission cannot read, search or draft your mail.');
    expect(privacy).toContain('By default, the agent is instructed to show you the recipients, subject and text first and to send only after you say yes. You can tell it to send without asking.');
  });

  it('limits Drive to the files picked or created, and says where they are picked', () => {
    expect(privacy).toContain('<strong>Google Drive, picked and created files only.</strong>');
    expect(privacy).toContain('It cannot open your other files.');
    expect(privacy).toContain('You pick files in Sutur on the web, on Google’s own page.');
  });

  it('says how long each kind of Google data is kept', () => {
    for (const row of ['Google sign-in tokens', 'Emails your agent sends with Gmail', 'Google Drive files you pick or the agent creates', 'A Google Drive pick on its way to your message']) {
      expect(privacy).toContain(`<td>${row}`);
    }
  });

  it('makes the Limited Use statement cover all Google data', () => {
    expect(privacy).toContain('including the Limited Use requirements. That covers all Google data named here: your calendar events, the emails your agent sends, and the Drive files you pick or it creates.');
  });

  it('says how to disconnect Google: Delete revokes, Turn off keeps the sign-in', () => {
    expect(privacy).toContain('open it in Apps and press <strong>Delete</strong>. Sutur then also asks Google to revoke the access. <strong>Turn off</strong> only stops the agent from using it and keeps the sign-in.');
    expect(del).toContain('deleting the app in Sutur (in Apps, press <strong>Delete</strong>) also asks Google to revoke Sutur’s access.');
    expect(del).not.toContain('It does not cancel access you granted at another service, for example Google or Microsoft.');
  });

  it('says account deletion leaves sent emails and Drive files in the Google account', () => {
    expect(del).toContain('Emails your agent sent from your Gmail, and files in your Google Drive, including files the agent created');
  });

  it('describes nothing that is not built', () => {
    // Photo sorting is described since SUTUR-3686. Only its section, table rows and withdraw item are exempt.
    const photoSorting = [
      /<p><strong>Photo sorting \(iPhone app\)\.<\/strong>(?:(?!<\/p>).)*<\/p><ul>(?:(?!<\/ul>).)*<\/ul>/,
      '<tr><td><strong>New photos</strong> (iPhone app, only if you turn on photo sorting): a small copy of each new photo, and the names of the albums in your list</td><td>To put each new photo in one of your albums</td></tr>',
      '<tr><td>Photo copies and album names sent for sorting</td><td>Not saved. Held in memory only while the photo is handled. See Photo sorting above for what the receiving companies may keep.</td></tr>',
      '<tr><td>Your agreement to photo sorting</td><td>Until you turn sorting off, turn it on for another iPhone, or the iPhone’s sign-in is removed. On an iPhone not used for 30 days it can stay longer, but it has no effect.</td></tr>',
      '<li><strong>Photo sorting</strong> (iPhone app): turn off <strong>Sort my new photos</strong>. See Photo sorting above.</li>',
    ];
    const rest = photoSorting.reduce<string>((page, part) => page.replace(part, ''), privacy);
    expect(rest + del).not.toMatch(/photo (sorting|library)|sorts? your photos/i);
  });
});

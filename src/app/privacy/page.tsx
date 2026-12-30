import Link from 'next/link';
import { ADDRESS, COMPANY, LegalPage, Mail, Phones, Table } from '../../components/legal/LegalPage';
import { pageMetadata } from '../../lib/preview';

export const metadata = pageMetadata({ path: '/privacy', title: 'Privacy Policy', description: 'What Sutur collects when you use it, how, why, who receives it, how long we keep it, how to withdraw consent and how to have your data deleted.' });

export default function Privacy() {
  return <LegalPage title="Sutur Privacy Policy">
    <p>Effective <time dateTime="2026-12-30">30 December 2026</time></p>
    <p>This policy explains what Sutur Inc. (&ldquo;Sutur&rdquo;, &ldquo;we&rdquo;) collects when you use <strong>Sutur</strong>: the iPhone app, the Android app, the Mac app, the Windows app, the web app at app.sutur.ai, and the AI agent that works for your organisation. The Android, Mac and Windows apps show the same web app. Where a statement below covers only some of these, it says which. A separate section covers the website at sutur.ai. It explains what we collect, how we collect it, every way we use it, who receives it, how long we keep it, how to withdraw your consent and how to have your data deleted.</p>
    <p>Sutur is a business product. Your organisation gives you your account, and your organisation&rsquo;s workspace (its &ldquo;seat&rdquo;) holds the agent&rsquo;s work. Where your organisation has its own agreement with Sutur, that agreement also governs how we handle its data.</p>

    <h2>What we collect and why</h2>
    <p>We collect only what Sutur needs to work. We do not sell your data. We do not use it for advertising. We do not track you across other companies&rsquo; apps or websites. Sutur contains no advertising, analytics or crash-reporting software.</p>
    <Table head={['What', 'Why']} rows={[
      [<><strong>Your email address and password.</strong> Your organisation&rsquo;s administrator sets the email when inviting you. We store the password only as an Argon2id hash. If you turn on two-step sign-in, we store its secret encrypted.</>, 'To sign you in, and to send invitations and password-reset emails'],
      [<><strong>Your name</strong> as your organisation&rsquo;s workspace records it</>, <>To show who you are in Sutur and to name your phone (for example &ldquo;Sam&rsquo;s iPhone&rdquo;) when you lend it files</>],
      [<><strong>Account and device identifiers</strong>: your account id, your session and device ids, and the public key your phone creates for its device session (in the Secure Enclave on an iPhone, in the Keystore on an Android phone)</>, <>To keep you signed in, and to make sure a session can&rsquo;t be copied to another device. The private keys never leave your phone.</>],
      [<><strong>Notification details</strong>: the push token Apple (iPhone) or Google (Android) gives your phone, or your browser&rsquo;s push address, and the public key your phone or browser uses to decrypt notifications</>, 'To deliver notifications'],
      [<><strong>What you write and share with Sutur</strong>: chat messages, instructions, feedback on answers, and files you attach (documents, photos, videos)</>, 'To do the work you ask the agent to do'],
      [<><strong>New photos</strong> (iPhone app, only if you turn on photo sorting): a small copy of each new photo, and the names of the albums in your list</>, 'To put each new photo in one of your albums'],
      [<><strong>Pages</strong> the agent makes for you, with their version history</>, 'To show them in your Pages grid and let you go back to an earlier version'],
      [<><strong>The agent&rsquo;s notes</strong>: a wiki the agent keeps about the people, projects and files it works on, including facts it learns about you in your chats. It does not store passwords or keys in it.</>, 'So the agent remembers what you told it and does not ask twice'],
      [<><strong>Rooms</strong>: where your organisation uses them, the names of rooms, the messages people post, their edits and reactions, and the files and voice notes they share</>, 'To let people in your organisation message each other and their agents'],
      [<><strong>Dictation and voice notes</strong>: audio, recorded only while you dictate or record</>, 'To turn your speech into text. A dictation clip is deleted after transcription; the text joins your chat. See Voice below.'],
      [<><strong>Calendar</strong>: if you connect a Google or Microsoft calendar, the meetings the agent reads, and any event it creates or changes on your instruction</>, 'To show your day and to schedule for you'],
      [<><strong>Email your agent sends with Gmail</strong>: if you connect Google through Sutur&rsquo;s own Google client, the recipients, subject, text and any attachments of the emails it sends for you</>, 'To send email from your Gmail when you ask'],
      [<><strong>Google Drive files</strong>: if you connect Google through Sutur&rsquo;s own Google client, the names, ids and contents of the files you pick, and of the files the agent creates</>, 'To do the work you ask for with those files'],
      [<><strong>Phone files</strong> (iPhone and Android apps, for organisations that have this feature): the names and contents of files inside folders you choose to lend from your phone, and only those folders</>, 'So the agent can read and change those files for you. On Android, the agent reaches the folders only while Sutur is open. You can turn this off at any time.'],
      [<><strong>Your computer</strong> (Mac and Windows apps): if you pair your computer, the files and other content the agent reads or changes there on your instruction</>, 'So the agent can work on your computer for you. You can unpair it at any time.'],
      [<><strong>Connected apps</strong>: if you connect accounts such as email, calendar, an ERP or code hosting, their credentials, and whatever the agent reads there for your tasks</>, 'To let the agent act in those apps on your instructions'],
      [<><strong>Your agreement before you connect Google</strong>: if you connect Google through Sutur&rsquo;s own Google client, that you agreed to send calendar events, sent emails and picked or new Drive files to your AI account, the version of the text you saw, and when</>, 'To show that you agreed before your Google account was connected'],
      [<><strong>Your ChatGPT or Claude plan sign-in</strong>, if you connect your plan</>, 'So the agent can use that plan for your chats'],
      [<><strong>IP address and sign-in events</strong>: the time, the outcome, your IP address and a hash of your email</>, 'To protect accounts against abuse and to investigate security incidents'],
    ]} />
    <p>We don&rsquo;t collect your location, contacts, health or financial information, or your browsing history.</p>

    <h2>How we collect it</h2>
    <ul>
      <li><strong>From you.</strong> You type, dictate, attach, lend or connect it in Sutur.</li>
      <li><strong>From your organisation.</strong> Its administrator gives us your email and name when inviting you.</li>
      <li><strong>From your phone, computer and browser.</strong> Sutur reads device identifiers and push tokens, and your IP address when you sign in.</li>
      <li><strong>From apps you connect,</strong> and from the agent&rsquo;s own work, such as the pages and notes it writes.</li>
    </ul>

    <h2>How we use it</h2>
    <p>We use your data only to:</p>
    <ul>
      <li>sign you in and keep your account and devices secure;</li>
      <li>run the agent and do the work you ask for, including sending your content to the AI providers below;</li>
      <li>deliver notifications and send invitation and password-reset emails;</li>
      <li>protect the service against abuse and investigate security incidents;</li>
      <li>answer your support requests, and your requests to access, correct or delete data;</li>
      <li>meet legal duties.</li>
    </ul>

    <h2>Who receives your data</h2>
    <h3>Sutur&rsquo;s own services</h3>
    <ul>
      <li>Sign-in and the Sutur service run on Amazon Web Services in Frankfurt, Germany (eu-central-1). Rooms and their files are stored there too.</li>
      <li>Your organisation&rsquo;s agent runs on a dedicated server, normally hosted by Hetzner Online in Falkenstein, Germany. An organisation&rsquo;s server may be placed elsewhere, or the organisation may provide its own. Your chats, files, pages and the agent&rsquo;s notes are kept on it.</li>
      <li>Cloudflare carries all web traffic to app.sutur.ai.</li>
      <li>Amazon Simple Email Service sends invitation and password-reset emails.</li>
    </ul>
    <p><strong>AI model providers.</strong> To answer you, your organisation&rsquo;s agent sends the content of your conversations to an AI model provider. That includes the messages, the files and folder contents it reads, and its instructions and memory. Who receives it depends on the AI account that your agent uses.</p>
    <ul>
      <li><strong>Sutur&rsquo;s model.</strong> Your organisation&rsquo;s agent uses a model that Sutur supplies when it is not set to use an account that you or your organisation connected: before one is connected, after you remove the one in use, or when you choose Sutur&rsquo;s model in Settings. Your content then goes through OpenRouter to a company that runs the model. That is a DeepSeek model, unless the agent is set to another one. Photos, screenshots and PDF pages that the agent looks at go through OpenRouter to Google, to a Google Gemini model, unless the agent is set to another one. OpenRouter and those companies handle this content under their own terms and privacy policies. The points below about voice, speech, web search and the command safety check apply here too.</li>
      <li><strong>Your own account.</strong> Connect your own ChatGPT or Claude account, or your own API key (OpenRouter, OpenAI, Anthropic, Google, xAI, DeepSeek, Z.ai, Moonshot AI (Kimi), MiniMax or Alibaba Cloud (Qwen)). While your agent uses it, your content goes to that provider under your or your organisation&rsquo;s own agreement with it, and that provider&rsquo;s terms and privacy policy apply to it. Sutur makes no promise about how that provider handles it. The sign-in or key is stored on your organisation&rsquo;s server. The code you paste to sign in to Claude is sealed in transit and used only to complete that sign-in.</li>
      <li><strong>Voice:</strong> dictation is normally transcribed on your organisation&rsquo;s own Sutur server, and the audio does not leave it. Only three kinds of recording go through OpenRouter, with zero data retention requested. OpenRouter passes the audio to Microsoft, ElevenLabs and Google: a voice note on a server with hosted transcription, dictation by a person who speaks Lebanese Arabic on such a server, and a Rooms voice note from a person with no server of their own. OpenRouter then passes the transcript text, not the recording, to a company that runs a DeepSeek model, also with zero data retention requested. This holds whichever AI account you use.</li>
      <li><strong>Speech:</strong> when the agent turns text into speech, the text goes to Microsoft&rsquo;s online read-aloud service. This holds whichever AI account you use.</li>
      <li><strong>Web search:</strong> when the agent searches the web for you, the search terms and the pages it opens go to a search provider. That is OpenAI if your organisation uses a ChatGPT account, and Anthropic if it uses a Claude account; otherwise it is Exa, Parallel, Firecrawl and Keenable, without your identity, except that with an xAI key the search terms go to xAI.</li>
      <li><strong>Command safety check:</strong> where it is on, an automatic check can read some actions before the agent takes them. On a computer you have paired, these are a command, a script, a web address or text to type and, where a rule names another person, that person&rsquo;s request to read or change your files. In Discord, with or without a paired computer, these are requests to delete a message or change a role, where you have allowed that without being asked each time. The check only decides whether the agent may go ahead, must ask you first, or must not do it. It receives the action, with details such as the folder, the app or a file path, and your recent messages in that chat, or the instruction you approved for a scheduled job. It can also receive your rules for what the agent may do and, where a rule names another person, that person&rsquo;s recent messages. It can contain calendar, email or Drive file details if any of these do. It goes through OpenRouter to Parasail, which runs a DeepSeek model for it. This holds whichever AI account you use.</li>
      <li><strong>Consent:</strong> the Sutur iPhone app and the Sutur Android app ask for your permission before your content is first sent to an AI provider, and name the providers. You can withdraw it at any time (see below).</li>
    </ul>
    <p><strong>Photo sorting (iPhone app).</strong> This puts each new photo in an album from your list. It is off until you turn it on and agree on a separate screen. Your organisation&rsquo;s server may not offer it.</p>
    <ul>
      <li><strong>What is sent:</strong> a small copy of each photo dated after you turned sorting on, and the names of all the albums in your list. This includes pictures that you save from other apps, for example from a chat. If you use iCloud Shared Photo Library, new photos that other people add to it can be sent too. The copy has no location, date or camera details. It still shows what is in the photo, such as faces and text.</li>
      <li><strong>What is not sent:</strong> older photos, videos, hidden photos, your original files, and screenshots that your iPhone marks as screenshots.</li>
      <li><strong>When:</strong> only while Sutur is open, you have given your permission for AI providers and Sutur can access all your photos. Photos that you take at other times wait on your iPhone and are sent later, when these conditions are met. But if you withdraw your permission for AI providers, or sorting stops until you agree again, photos not sent by then, and photos that you take before sorting starts again, are never sent. On mobile data or a personal hotspot, photos wait for Wi-Fi unless you turn on <strong>Use mobile data</strong>. If something fails, the app can send the same photo again.</li>
      <li><strong>Who receives it:</strong> the copy and the album names go through the Sutur service to your organisation&rsquo;s server. That server sends them to OpenRouter, which passes them to Google. Google&rsquo;s AI model picks one album, or none. This holds whichever AI account you use. We add no name, email address or account id to the request. Your agent takes no part, and the photo does not join a chat. If the company or model that receives photos changes, sorting stops until you agree again.</li>
      <li><strong>What we keep:</strong> no copy of the photo. The copy and the album names are held in memory only while the photo is handled, and our logs contain neither. We keep your agreement: your account and iPhone, the version of the text you saw, the company and model it named, and when. To limit how many photos are sorted in a day, we also hold the times of your recent ones in memory. Your iPhone records an identifier, the result and times for each photo it tries, and deletes these records when you turn sorting off.</li>
      <li><strong>What OpenRouter and Google keep:</strong> we ask OpenRouter for zero data retention, no data collection and Google only. If it cannot do that, the photo is not sorted. This does not mean that nothing is ever kept. <a href="https://openrouter.ai/privacy">OpenRouter&rsquo;s privacy policy</a> says it does not keep images longer than it needs to pass them on, except for abuse detection, security, billing or legal duties. It keeps technical details of each request and gives each input a topic category that it does not link to an account. It may keep content that it flags as possible child sexual abuse material, to review and report it. Google&rsquo;s published terms let it <a href="https://docs.cloud.google.com/vertex-ai/generative-ai/docs/vertex-ai-zero-data-retention">hold a request in memory for up to 24 hours</a>, and <a href="https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/abuse-monitoring">log one to check for abuse for up to 90 days</a>, where Google staff may review it.</li>
      <li><strong>How to turn it off:</strong> turn off <strong>Sort my new photos</strong> in the iPhone app. The iPhone stops sending, and we delete your agreement. If the iPhone is offline, the app tells us the next time you open it with a connection while signed in. If you sign out or delete the app first, we can keep your agreement, but it has no effect. Withdrawing your permission for AI providers on that iPhone also stops photo sorting. A photo already sent cannot be called back.</li>
    </ul>
    <p><strong>Apple.</strong> Apple&rsquo;s push service delivers notifications to your iPhone. It receives your phone&rsquo;s push token and a notification that says only &ldquo;Sutur &ndash; New activity&rdquo;. The actual text is encrypted to a key that exists only on your phone, so neither Apple nor the push servers can read it. Apple holds a notification for up to 12 hours if your phone is off.</p>
    <p><strong>Google.</strong> Google&rsquo;s Firebase Cloud Messaging delivers notifications to the Android app. It receives your phone&rsquo;s push token and an encrypted message that only your phone can read. Google holds it for up to 12 hours if your phone is off.</p>
    <p><strong>Browser push services.</strong> If you turn on notifications in a browser, the push service of that browser (Google, Mozilla, Apple or Microsoft) receives your browser&rsquo;s push address and an encrypted message that only your browser can read.</p>
    <p><strong>Discord and WhatsApp.</strong> If your organisation connects its agent to Discord or WhatsApp, what you and the agent write in that chat passes through that service, under its own terms. In some of those chats, the command /moa sends one message to several AI providers at once: OpenAI through a ChatGPT sign-in, and DeepSeek and Anthropic through an OpenRouter key. It reaches a provider only where your organisation&rsquo;s agent has that sign-in or key.</p>
    {/* The client sentence below covers both cases: a client or app registration that the person creates, and Sutur's own Google client (SUTUR-3229). The Google user data paragraph is the Limited Use statement that Google's verification requires. Its scope list (openid, email, profile, calendar.events, gmail.send, drive.file) must match the consent screen of Sutur's Google client (SUTUR-3229). The sign-in asks for openid, email and profile, but nothing keeps the profile, so the page must not say that Sutur keeps it or signs people in with it. Its wording on AI accounts and training must match the screen shown when a person connects Google (SUTUR-3525). */}
    <p><strong>Apps you connect.</strong> If you connect another service, including Google (Calendar, Gmail and Drive) or a Microsoft calendar, the agent sends it what your tasks need, on your instructions. You connect a Google account through Sutur&rsquo;s own Google client, or through a Google Cloud client that you create yourself. You connect a Microsoft account through a Microsoft app registration that you create yourself. Either way, you can revoke that access at Google or Microsoft.</p>
    <p><strong>Google user data.</strong> When you connect your Google account through Sutur&rsquo;s own Google client, we ask Google for the three permissions below. The sign-in also asks for your basic profile (your name, email address and profile picture), and Google shows this on its own page. Sutur does not keep this profile, and connecting Google does not sign you in to Sutur. The agent uses the three permissions only on your instructions:</p>
    <ul>
      <li><strong>Calendar.</strong> It reads and changes the events in your main Google calendar, to show your day and to schedule for you.</li>
      <li><strong>Gmail, sending only.</strong> It sends email from your address when you ask. This permission cannot read, search or draft your mail. A sent email goes to Google and to the people you address, with its recipients, subject, text and any attachments. By default, the agent is instructed to show you the recipients, subject and text first and to send only after you say yes. You can tell it to send without asking.</li>
      <li><strong>Google Drive, picked and created files only.</strong> It reads and changes the files you pick and the files it creates, to do the work you ask for. It cannot open your other files. You pick files in Sutur on the web, on Google&rsquo;s own page. Google tells Sutur the ids of the files you picked, your organisation&rsquo;s agent reads their names, and both are added to your message. Sutur holds a pick in memory only, for a few minutes.</li>
    </ul>
    <p>You can leave Gmail or Drive unticked on Google&rsquo;s page. Google Calendar must stay ticked for the connection to work.</p>
    <p>Before you continue to Google, Sutur shows you a separate screen and asks you to agree that your calendar events, the emails your agent sends and the Drive files you pick or it creates are sent to the AI provider behind the AI account your agent uses. That is an account that you or your organisation connected, and its provider&rsquo;s terms apply to it. Google doesn&rsquo;t allow this data to be used to train AI models, so we ask you to confirm that training is turned off in that account. We don&rsquo;t use Google user data to train AI models. Separately, when what the command safety check reads contains calendar, email or Drive file details, we send them to OpenRouter and Parasail too, only for that check.</p>
    <p>The Google sign-in is kept on your organisation&rsquo;s server until you delete the app. Sent emails stay in your Gmail, and files stay in your Drive. Your chats, and the notes or files the agent made from your calendar events, emails or Drive files, stay until you delete them. To disconnect Google, see <em>Withdrawing consent and controlling your data</em> below.</p>
    <p>We don&rsquo;t sell Google user data or use it for advertising, and people at Sutur don&rsquo;t read it unless you ask us to, it is needed for security, or the law requires it.</p>
    <p>Sutur&rsquo;s use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements. That covers all Google data named here: your calendar events, the emails your agent sends, and the Drive files you pick or it creates.</p>
    <p><strong>People in your organisation.</strong> In a room, every member can read what is posted there. An organisation administrator can remove any message. Your agent sees only what is addressed to it.</p>
    <p><strong>Required by law.</strong> We disclose data when the law requires it.</p>
    <p>We don&rsquo;t share your data with anyone other than the recipients named or described in this section.</p>

    <h2>This website (sutur.ai)</h2>
    <p>This section covers the website at sutur.ai, not the apps. The website has no accounts, no advertising, no analytics software and no tracking software. Our code sets no cookies. The website loads its fonts and images from itself, not from another company. If you pause its animations, your browser remembers that choice on your device. That choice is not sent anywhere.</p>
    <p><strong>Booking a demo.</strong> The booking form asks for your first and last name, country, city, phone number and work email, and, if you choose, your company and a note. The website does not send these details to a server of ours. When you press <em>Choose a time</em>, your browser loads Calendly&rsquo;s scheduling page in a frame on the site, and passes those details to Calendly so it can fill in your booking. You finish the booking inside Calendly. Calendly holds the booking and sends the confirmation, under its own terms and privacy policy. The frame on our site does not show Calendly&rsquo;s own cookie notice, so Calendly&rsquo;s privacy policy, not this page, tells you what it stores on your device. We see your booking in Calendly and in the calendar connected to it, and we use it to prepare and hold the call. To have your booking details corrected or deleted, write to <Mail />.</p>
    <p><strong>The host.</strong> GitHub Pages serves the website. When you load a page, GitHub receives your IP address and browser details, under GitHub&rsquo;s own terms. We run no server code on the website.</p>

    <h2>How long we keep it</h2>
    <Table head={['Data', 'Retention']} rows={[
      ['Account (email, password hash, two-step data)', 'Until your account is deleted'],
      ['Your agreement before you connect Google (that you agreed, the text version and when)', 'Until your account is deleted'],
      ['Google sign-in tokens (they let the agent reach your Google account)', 'Kept on your organisation’s server until you delete the Google app in Sutur or your account is deleted. Turning the app off keeps them.'],
      ['Emails your agent sends with Gmail', 'The sent email stays in your Gmail and with its recipients. What your chat holds of it is kept with that conversation.'],
      ['Google Drive files you pick or the agent creates', 'The files stay in your Google Drive. Their names and ids, and what the agent read or copied from them, are kept with your conversations, files and notes until deleted.'],
      ['A Google Drive pick on its way to your message', 'Held in memory only, for a few minutes'],
      ['Command safety check: the short reason shown when it asks you first, kept on your organisation’s server with the request', 'Removed once the request has been finished for 7 days, when the server next updates its list of requests. Sooner if more than 1,024 requests are finished.'],
      ['Web sign-in sessions', 'End after 30 days without use, and after 90 days in any case'],
      ['iPhone and Android device sessions', 'End after 30 days without use, or when you sign out or remove the device'],
      ['Push registrations', 'Removed with the device, or when Apple or Google reports the token is no longer valid'],
      ['Photo copies and album names sent for sorting', 'Not saved. Held in memory only while the photo is handled. See Photo sorting above for what the receiving companies may keep.'],
      ['Your agreement to photo sorting', 'Until you turn sorting off, turn it on for another iPhone, or the iPhone’s sign-in is removed. On an iPhone not used for 30 days it can stay longer, but it has no effect.'],
      ['Conversations on your organisation’s agent', 'Kept until you or your organisation deletes them. You can delete a conversation at any time.'],
      ['Files you upload, files the agent saves for you, pages and the agent’s notes', 'Kept on your organisation’s agent until deleted. If you unsave a page, its version history stays on the server until it is deleted.'],
      ['Earlier versions of files the agent changes there', '7 days'],
      ['Dictation clips', 'Deleted when the transcription finishes, whatever the outcome. A clip that is left behind is deleted at the next dictation on that server, if it is more than 10 minutes old.'],
      ['Rooms messages and files', 'Kept until your organisation’s administrator sets a limit in days; after that they are deleted when they pass it. A deleted message leaves only a note that it was removed.'],
      ['Rooms you delete', '30 days, so they can be restored, then erased'],
      ['Rooms uploads you did not send', 'Cleared within 25 hours'],
      ['Rooms voice notes', 'The audio expires when it passes your organisation’s limit for files, and the transcript goes with its message when it passes the limit for messages. Your organisation’s administrator sets both limits.'],
      ['A Rooms administrator’s removal of a message', 'A record that it happened, with ids only and no text, is kept longer than the message'],
      ['Sign-in security logs', '400 days'],
      ['Database backups', '7 days'],
      ['Optional backups of your organisation’s agent, if your organisation enables them', 'By default, 30 days off-site, plus the last 3 on the server. Your organisation’s setup may differ.'],
      ['Files of yours that the agent changed or deleted on your iPhone', 'Kept as copies on your phone only, so you can restore them, until you sign out or delete the app'],
    ]} />
    <p>Content that AI and search providers received is kept under their own retention policies. Where we say above that we request zero retention, that request does not mean that nothing is ever kept. For photos, we say above what can still be kept.</p>

    <h2>Withdrawing consent and controlling your data</h2>
    <ul>
      <li><strong>AI providers:</strong> in the iPhone app or the Android app, go to <strong>Settings › Account</strong> and withdraw your permission for that phone. Sutur then stops sending new messages to AI providers from that phone, and Phone files stops lending that phone&rsquo;s folders. An answer that already started, messages already waiting in a chat&rsquo;s queue and your other devices are not affected. Your scheduled jobs still run, but they can&rsquo;t read that phone&rsquo;s folders. Your chats stay, but you can&rsquo;t send from that phone until you agree again.</li>
      <li><strong>Phone files</strong> (a feature your organisation may have): turn the switch off in Phone files in the iPhone or Android app. The agent loses access to the folders at once.</li>
      <li><strong>Photo sorting</strong> (iPhone app): turn off <strong>Sort my new photos</strong>. See Photo sorting above.</li>
      <li><strong>Connected apps and calendars:</strong> disconnect or delete them in Sutur. This deletes the connection and the credentials Sutur holds. For a Google account connected through Sutur&rsquo;s own Google client, open it in Apps and press <strong>Delete</strong>. Sutur then also asks Google to revoke the access. <strong>Turn off</strong> only stops the agent from using it and keeps the sign-in. If your Google Account still lists Sutur under third-party access, remove it there. For other services, this does not cancel access you granted there; revoke that at the service. It does not delete earlier chats, emails already sent or files in your Google Drive.</li>
      <li><strong>ChatGPT or Claude plan:</strong> remove the account in Settings to sign out of it.</li>
      <li><strong>Notifications:</strong> turn them off in your phone&rsquo;s system settings for Sutur, or in your browser&rsquo;s site settings.</li>
      <li><strong>Microphone:</strong> turn it off in your phone&rsquo;s or browser&rsquo;s settings for Sutur.</li>
      <li><strong>Delete your account</strong> to end all of it (below).</li>
    </ul>

    <h2>Deleting your account</h2>
    <p>In the Sutur app, go to <strong>Settings › Account › Delete account</strong> and confirm with your email and current password (and your two-step code if you use one). Sutur staff complete the deletion <strong>within 30 days</strong> and email you when it is done. If you can&rsquo;t use the app, write to <Mail />. What is deleted, and what remains for a time, is set out at <Link href="/delete-account">https://sutur.ai/delete-account</Link>.</p>

    <h2>Your rights</h2>
    <p>You can ask us for a copy of your data, to correct it, or to delete it. Where the law gives you more rights, for example in the European Union, the United Kingdom or California, you can also object to or restrict processing. Write to <Mail />.</p>
    <p>If your organisation gave you your account, we may pass your request to your organisation, since it decides how its workspace is used.</p>

    <h2>Security</h2>
    <ul>
      <li>Your phone&rsquo;s sign-in is bound to a key in its Secure Enclave (iPhone) or Keystore (Android).</li>
      <li>Notifications are encrypted to a key that only your phone or browser holds.</li>
      <li>Files you lend from your phone travel end-to-end encrypted to your organisation&rsquo;s agent.</li>
      <li>Rooms names, messages and files are sealed with a key held for your organisation.</li>
      <li>Our databases on Amazon Web Services are encrypted at rest.</li>
    </ul>

    <h2>Children</h2>
    <p>Sutur is for work. It is not directed at children, and accounts are issued only by organisations.</p>

    <h2>International transfers</h2>
    <p>Sutur Inc. is a US company. Our main services run in Germany. AI providers and other recipients listed above may process data in the United States and other countries.</p>

    <h2>Changes</h2>
    <p>If we change this policy, we will post the new version here with a new effective date. If the change is significant, we will also tell you in the app.</p>

    <h2>Contact</h2>
    <p>{COMPANY}<br />{ADDRESS}<br />Privacy: <Mail /><br />Phone: <Phones /></p>
  </LegalPage>;
}

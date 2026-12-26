import Link from 'next/link';
import { ADDRESS, LegalPage, Mail, Phones } from '../../components/legal/LegalPage';
import { pageMetadata } from '../../lib/preview';

export const metadata = pageMetadata({ path: '/support', title: 'Support', description: 'How to reach Sutur support, get started, and fix common problems.' });

export default function Support() {
  return <LegalPage title="Sutur support">
    <p><strong>Email:</strong> <Mail /><br /><strong>Phone:</strong> <Phones /></p>
    <p>This page describes the iPhone app. The Android, Mac and Windows apps show the same web app.</p>

    <h2>Getting started</h2>
    <ul>
      <li><strong>Sutur needs a workspace account.</strong> Your organisation&rsquo;s administrator invites you by email. Open the invitation and set a password, then sign in on the app&rsquo;s first screen with that email and password.</li>
      <li><strong>No invitation?</strong> Ask your organisation&rsquo;s Sutur administrator, or write to us.</li>
    </ul>

    <h2>Common questions</h2>
    <h3>I don&rsquo;t get notifications on my iPhone.</h3>
    <p>Open iOS <strong>Settings → Notifications → Sutur</strong> and allow notifications. Then open Sutur once so it can register.</p>
    <p>A notification that says only &ldquo;New activity&rdquo; means your phone couldn&rsquo;t decrypt the message. Sign out and sign in again to make new keys.</p>
    <h3>What is &ldquo;Phone files&rdquo;?</h3>
    <p>Some organisations have this feature; yours may not. On iPhone, long-press the Sutur icon and choose <strong>Phone files</strong>. On Android the same shortcut appears once your organisation has the feature. There you can lend Sutur one or more folders from your phone. The agent can work only inside those folders. On Android, the agent reaches them only while Sutur is open. If it changes or deletes a file, Sutur keeps a copy on your phone that you can restore. Turn the switch off to stop.</p>
    <h3>What can the agent do for me?</h3>
    <p>It works for you in chat. It can make pages, keep notes in its wiki, read and schedule your calendar, work in apps you connect, and take dictation and voice notes. For many actions it asks you first, and your own rules decide which ones it may take without asking.</p>
    <h3>Connect my own ChatGPT or Claude account.</h3>
    <p>Your agent works with the AI account that you or your organisation connected. To connect yours, go to <strong>Settings</strong> in the app, add your account and follow the sign-in steps. If your agent does not start to use it, choose it under <strong>Model</strong>. To stop using it, remove the account in the same place.</p>
    <h3>How do I connect or disconnect an app or calendar?</h3>
    <p>Use the connections in Settings. Disconnecting removes what Sutur holds for that connection. To cancel the access fully, also revoke it in that service&rsquo;s own security settings.</p>
    <h3>Stop sending my data to AI providers.</h3>
    <p>In the iPhone app or the Android app, go to <strong>Settings › Account</strong> and withdraw your permission for that phone. Sutur then stops sending new messages to AI providers from that phone, and Phone files stops lending that phone&rsquo;s folders. An answer that already started, messages already waiting in a chat&rsquo;s queue and your other devices are not affected. Your scheduled jobs still run, but they can&rsquo;t read that phone&rsquo;s folders. Your chats stay, but you can&rsquo;t send from that phone until you agree again.</p>
    <h3>Dictation doesn&rsquo;t start on my iPhone.</h3>
    <p>Allow the microphone in <strong>Settings → Sutur</strong>. Sutur uses the microphone only while you dictate.</p>
    <h3>Sign out, or remove a lost phone.</h3>
    <ul>
      <li>To sign out, use Sign out in the app&rsquo;s account menu.</li>
      <li>To remove a lost phone, sign in to <a href="https://app.sutur.ai">https://app.sutur.ai</a> on a computer and remove the phone under your devices.</li>
    </ul>
    <h3>Which AI providers see my data?</h3>
    <p>See the &ldquo;Who receives your data&rdquo; section of our privacy policy: <Link href="/privacy">https://sutur.ai/privacy</Link></p>
    <h3>Delete my account.</h3>
    <p>In the app, go to <strong>Settings › Account › Delete account</strong>, or go to <Link href="/delete-account">https://sutur.ai/delete-account</Link>. Deletion is completed within 30 days.</p>

    <h2>Report a problem or abuse</h2>
    <p>Write to <Mail />. Tell us:</p>
    <ul>
      <li>your Sutur version (iOS <strong>Settings → General → iPhone Storage → Sutur</strong>)</li>
      <li>your iPhone model and iOS version</li>
      <li>what happened</li>
    </ul>
    <p>Never send your password.</p>

    <h2>Company</h2>
    <p>Sutur Inc., a Delaware corporation<br />{ADDRESS}</p>
  </LegalPage>;
}

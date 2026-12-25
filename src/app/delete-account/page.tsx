import Link from 'next/link';
import { ADDRESS, COMPANY, LegalPage, Mail, Phones, Table } from '../../components/legal/LegalPage';
import { pageMetadata } from '../../lib/preview';

export const metadata = pageMetadata({ path: '/delete-account', title: 'Delete your account', description: 'How to ask Sutur to delete your account, what is deleted, and what remains for a time.' });

export default function DeleteAccount() {
  return <LegalPage title="Delete your Sutur account">
    <h2>How to ask</h2>
    <p><strong>In the app:</strong></p>
    <ol>
      <li>Open Sutur and go to <strong>Settings › Account › Delete account</strong>.</li>
      <li>Confirm with your email and current password. If you use two-step sign-in, enter your code too.</li>
      <li>You get an email confirming the request and the date by which it will be done.</li>
    </ol>
    <p>Asking again doesn&rsquo;t create a second request; you see the same pending request and date.</p>
    <p><strong>If you can&rsquo;t use the app,</strong> write to <Mail /> from the email address on your account.</p>

    <p><strong>Only want to stop something?</strong> You can withdraw your permission for AI providers in <strong>Settings › Account</strong>, turn off Phone files (if your organisation has it), or disconnect an app, without deleting your account. See <Link href="/privacy">https://sutur.ai/privacy</Link>.</p>

    <h2>What happens next</h2>
    <p>Sutur staff delete your account by hand <strong>within 30 days</strong> of your request. When they finish, they email you. To cancel before then, write to <Mail /> from the email address on your account.</p>
    <p>Nothing is deleted the moment you ask; the request starts the staff process below.</p>

    <h2>What Sutur staff delete</h2>
    <p><strong>Your sign-in account.</strong> Your email, password hash, username, two-step secret, recovery codes and sign-in links. If you signed in with Google through Sutur&rsquo;s own Google client, also the name, email address and profile picture Google gave us.</p>
    <p><strong>Your Sutur account data.</strong></p>
    <ul>
      <li>Your membership of the workspace, and with it:
        <ul>
          <li>your conversations&rsquo; records</li>
          <li>web push subscriptions</li>
          <li>chat runs</li>
          <li>pending app sign-ins</li>
        </ul>
      </li>
      <li>Your app connections and their stored credentials.</li>
      <li>Your approval decisions and feedback on answers.</li>
      <li>Your record of agreeing to send calendar events, sent emails and picked Drive files to your AI account.</li>
      <li>Your devices and their push registrations.</li>
      <li>Your web and phone sign-in sessions.</li>
    </ul>
    <p><strong>On your organisation&rsquo;s agent.</strong></p>
    <ul>
      <li>Your chats, your files and the agent&rsquo;s memory of you.</li>
      <li>The credentials and keys Sutur holds for you in its secrets store, and your push registrations.</li>
    </ul>
    <p><strong>Elsewhere.</strong> Disconnecting removes the credentials Sutur holds, and for Google the name, email address and profile picture Google gave us. For a Google account connected through Sutur&rsquo;s own Google client, deleting the app in Sutur (in Apps, press <strong>Delete</strong>) also asks Google to revoke Sutur&rsquo;s access. You can do that before you ask to delete your account, and check your Google Account&rsquo;s third-party access afterwards. For other services, disconnecting does not cancel access you granted there; revoke it in the service&rsquo;s own security settings.</p>

    <h2>What is not removed, or not at once</h2>
    <Table head={['What', 'How long']} rows={[
      ['Database backups', <>Up to <strong>7 days</strong>, until they rotate out</>],
      ['Emails your agent sent from your Gmail, and files in your Google Drive, including files the agent created', 'They stay in your Google account, and with the people who received them. Deleting your Sutur account does not remove them; delete them in Gmail or Google Drive.'],
      ['Backups of your organisation’s agent, if your organisation enabled them', 'Our staff do not delete these when they delete your account. They expire on their own under your organisation’s backup setting (by default 30 days off-site, plus the last 3 on the server).'],
      ['Sign-in security logs (the event, your IP address, a hash of your email, never the address itself)', <><strong>400 days</strong>, to protect the service against abuse</>],
      ['Sign-in throttle counters keyed by a hash of your email or username, and sign-out markers', 'They expire on their own'],
      ['The record that a phone was paired to lend files: its name (for example “Sam’s iPhone”) and public keys', 'Kept, marked as unpaired'],
      ['Content your organisation keeps in a shared workspace, including messages and files you posted in its Rooms', 'Controlled by your organisation, under the retention its administrator sets. Ask its administrator.'],
      ['What AI providers received while you used Sutur', <>Under each provider&rsquo;s own retention policy (see <Link href="/privacy">https://sutur.ai/privacy</Link>)</>],
      ['Data we must keep by law', 'Only as long as the law requires'],
    ]} />

    <h2>On your iPhone</h2>
    <ul>
      <li><strong>Sign out first</strong> if you can. Signing out deletes the app&rsquo;s sign-in keys, notification keys and website data on the phone.</li>
      <li><strong>Deleting the app</strong> removes its files, including the copies Sutur kept of files it changed in folders you lent. Your own files in those folders stay where they are.</li>
      <li><strong>iOS keeps an app&rsquo;s Keychain items after the app is deleted.</strong> Sutur keeps a small install marker there on purpose. If you were still signed in when you deleted the app, its keys also stay in the Keychain until you install Sutur again; the app then finds and deletes them. None of these items holds your messages or files, and none ever leaves the phone.</li>
    </ul>

    <h2>Questions</h2>
    <p><Mail /> · <Phones /> · {COMPANY}, {ADDRESS}</p>
  </LegalPage>;
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalDoc } from '@/components/legal/LegalDoc';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Sutur collects, uses and protects your information when you use Rafic and sutur.ai.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return <LegalDoc title="Privacy Policy" updated="19 December 2026">
    <p>This Privacy Policy explains how <strong>Sutur Inc.</strong> (&ldquo;Sutur&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses and protects
      information when you use <strong>Rafic</strong>, our AI assistant, and the Sutur website at <Link href="/">sutur.ai</Link>. It also explains the
      choices you have. If you have any questions, contact us at <a href="mailto:hello@sutur.ai">hello@sutur.ai</a>.</p>

    <h2>What Rafic is</h2>
    <p>Rafic is an assistant that works inside the business tools a person chooses to connect &mdash; such as email, calendar, file storage and
      other apps &mdash; and carries out tasks on their behalf. It connects to those services only when you authorize it, and it asks for your
      approval before anything is sent, changed or deleted.</p>

    <h2>Information we collect</h2>
    <ul>
      <li><strong>Account information</strong> you give us when you sign up or we set up your seat: your name, work email, company and, where
        provided, your phone number.</li>
      <li><strong>Connections you authorize.</strong> When you connect a service (for example Google, Microsoft, or another app), that provider
        gives us an access credential (an OAuth token) so Rafic can act on your behalf. We store this securely and use it only to perform the
        tasks you ask for.</li>
      <li><strong>Content Rafic works with.</strong> To do a task you request, Rafic reads and writes the content involved &mdash; such as the
        emails, files, calendar entries or records in the services you connected. This content is processed to carry out your request.</li>
      <li><strong>Your instructions and conversations</strong> with Rafic, and a record of the actions it takes and the approvals you give.</li>
      <li><strong>Technical and usage data</strong> such as log records, IP address, browser and device information, and timestamps, which we use
        to run and secure the service.</li>
      <li><strong>Website data.</strong> When you visit sutur.ai or book a demo, we collect the information you submit (for example through our
        booking form) and basic analytics about how the site is used.</li>
    </ul>

    <h2>How we use your information</h2>
    <ul>
      <li>To provide and operate Rafic and the website.</li>
      <li>To carry out the specific tasks you ask Rafic to do, on the services you have connected.</li>
      <li>To keep the service secure, prevent abuse and troubleshoot problems.</li>
      <li>To communicate with you about your account, support requests and demos.</li>
      <li>To improve the service, using aggregated or de-identified information where possible.</li>
    </ul>
    <p>We do not sell your personal information, and we do not use the content of your connected services for advertising.</p>

    <h2>AI providers and other processors</h2>
    <p>To understand your requests and carry out tasks, Rafic sends the relevant content to third-party AI model providers (such as Anthropic)
      and to the services you have connected. These providers process that content solely to perform the task. We use their business and API
      offerings, under which your content is <strong>not</strong> used to train their models.</p>
    <p>We also rely on a small number of service providers to run Sutur &mdash; for example cloud hosting and infrastructure, and a scheduling
      tool for demos. They may process information on our behalf, only as needed to provide their service to us, and under confidentiality and
      data-protection obligations.</p>

    <h2>How your data is kept separate and secure</h2>
    <p>Each person&rsquo;s workspace runs in isolation, so one person&rsquo;s data and connections are not accessible to another. Connection
      credentials are held securely and separately from the assistant. Rafic asks for your approval before any action that sends, changes or
      deletes something. We apply access controls, encryption in transit and operational safeguards to protect your information, though no method
      of storage or transmission is completely secure.</p>

    <h2>How long we keep it</h2>
    <p>We keep your account information and connection settings for as long as your account is active. Content Rafic processes to complete a task
      is retained only as long as needed to provide the service and keep the relevant records. You can ask us to delete your data, and we will do
      so unless we are required to keep it by law.</p>

    <h2>Your choices and rights</h2>
    <ul>
      <li>You can disconnect any connected service at any time, which revokes Rafic&rsquo;s access to it.</li>
      <li>You can ask us to access, correct, export or delete your personal information.</li>
      <li>Depending on where you live, you may have additional rights under applicable data-protection law.</li>
    </ul>
    <p>To make any of these requests, contact us at <a href="mailto:hello@sutur.ai">hello@sutur.ai</a>.</p>

    <h2>International transfers</h2>
    <p>Sutur operates internationally, and your information may be processed in countries other than your own. Where we transfer personal
      information, we take steps to ensure it remains protected in line with this policy and applicable law.</p>

    <h2>Children</h2>
    <p>Rafic and sutur.ai are intended for business use by adults. They are not directed to children, and we do not knowingly collect personal
      information from anyone under 16.</p>

    <h2>Changes to this policy</h2>
    <p>We may update this Privacy Policy from time to time. When we do, we will change the &ldquo;Last updated&rdquo; date above, and for
      significant changes we will take reasonable steps to let you know.</p>

    <h2>Contact us</h2>
    <p>Sutur Inc. &mdash; <a href="mailto:hello@sutur.ai">hello@sutur.ai</a></p>
  </LegalDoc>;
}

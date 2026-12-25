import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalDoc } from '@/components/legal/LegalDoc';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of Rafic and the Sutur website.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return <LegalDoc title="Terms of Service" updated="19 December 2026">
    <p>These Terms of Service (&ldquo;Terms&rdquo;) govern your use of <strong>Rafic</strong>, our AI assistant, and the Sutur website at
      <Link href="/"> sutur.ai</Link>, provided by <strong>Sutur Inc.</strong> (&ldquo;Sutur&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using Rafic
      or the website, you agree to these Terms. If you are using Rafic on behalf of a company, you agree to them on that company&rsquo;s behalf.</p>

    <h2>The service</h2>
    <p>Rafic is an assistant that connects to the business tools you choose and carries out tasks on your behalf. It acts only on the
      connections you authorize and asks for your approval before anything is sent, changed or deleted. We may add, change or remove features over
      time to improve the service.</p>

    <h2>Your account</h2>
    <p>You are responsible for the accuracy of the information you give us and for keeping your access to Rafic secure. You must not share your
      access with people who are not authorized to use it, and you must tell us promptly if you believe your account has been misused.</p>

    <h2>Connected services and authorizations</h2>
    <p>When you connect a third-party service, you authorize Rafic to access and act within that service on your behalf. You confirm that you have
      the right to connect it and to let Rafic act on it. Your use of each connected service remains subject to that provider&rsquo;s own terms.
      You can disconnect a service at any time.</p>

    <h2>Acceptable use</h2>
    <p>You agree not to use Rafic or the website to:</p>
    <ul>
      <li>break the law, or infringe anyone&rsquo;s rights;</li>
      <li>access or act on accounts or data you are not authorized to use;</li>
      <li>send spam or malware, or attempt to disrupt, overload or gain unauthorized access to the service or others&rsquo; systems;</li>
      <li>reverse engineer or resell the service except as the law expressly allows.</li>
    </ul>

    <h2>Your content</h2>
    <p>You keep all rights in the content and data you and Rafic work with. You grant us the limited rights needed to operate the service and
      carry out your requests, as described in our <a href="/privacy">Privacy Policy</a>. You are responsible for the instructions you give Rafic
      and for reviewing the actions it asks you to approve.</p>

    <h2>Fees</h2>
    <p>Where Rafic is provided for a fee, the fees, billing and any trial terms are those set out in your order or agreement with us. Unless
      stated otherwise, fees are non-refundable.</p>

    <h2>Intellectual property</h2>
    <p>Sutur and its licensors own the Rafic service, the website and all related software, content and trademarks, except for your own content
      and the third-party services you connect. These Terms do not grant you any rights in them beyond the right to use the service.</p>

    <h2>Third-party services</h2>
    <p>Rafic works alongside services operated by others. We are not responsible for those services, their availability or their content, and
      your use of them is governed by their own terms.</p>

    <h2>Disclaimers</h2>
    <p>The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the fullest extent permitted by law, we disclaim all
      warranties, whether express or implied, including fitness for a particular purpose and non-infringement. Rafic uses AI, which can produce
      mistakes; you are responsible for reviewing its work before relying on it, which is why Rafic asks you to approve important actions.</p>

    <h2>Limitation of liability</h2>
    <p>To the fullest extent permitted by law, Sutur will not be liable for any indirect, incidental, special or consequential damages, or for
      lost profits or data. Our total liability for any claim relating to the service will not exceed the amount you paid us for the service in the
      twelve months before the claim.</p>

    <h2>Indemnification</h2>
    <p>You agree to defend and indemnify Sutur against claims arising from your use of the service in breach of these Terms or of the rights of
      others.</p>

    <h2>Suspension and termination</h2>
    <p>You may stop using the service at any time. We may suspend or end your access if you breach these Terms or if needed to protect the service
      or others. On termination, your right to use the service ends; sections that by their nature should survive will continue to apply.</p>

    <h2>Changes to these Terms</h2>
    <p>We may update these Terms from time to time. When we make a significant change, we will update the &ldquo;Last updated&rdquo; date and take
      reasonable steps to let you know. Your continued use of the service after a change means you accept the updated Terms.</p>

    <h2>Governing law</h2>
    <p>These Terms are governed by the laws of Ontario, Canada, without regard to its conflict-of-laws rules, and the courts located there will
      have jurisdiction over any dispute, unless a different mandatory law applies to you.</p>

    <h2>Contact us</h2>
    <p>Sutur Inc. &mdash; <a href="mailto:hello@sutur.ai">hello@sutur.ai</a></p>
  </LegalDoc>;
}

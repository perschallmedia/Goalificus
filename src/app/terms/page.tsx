import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Mail, MailingAddress } from "@/components/Doc";
import { site } from "@/lib/site";
export const metadata: Metadata = {};

export default function Page() {
  return (
    <Doc eyebrow="Legal" title="Terms and License Agreement">
      <p>These terms are an agreement between you and {site.company} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), the company behind Goalificus. They cover the Goalificus website and the Goalificus desktop app. By downloading, installing or buying Goalificus, you agree to these terms.</p>

      <h2>Who sells Goalificus</h2>
      <p>Goalificus is an assumed business name of {site.company}, an {site.companyState} limited liability company, registered with the {site.companyState} Secretary of State. Our order process is conducted by our online reseller Paddle.com, which is the Merchant of Record for all our orders. Paddle handles payment processing, billing, applicable transaction taxes and refunds. {site.company} provides software technical support and product assistance at <Mail />. Paddle&apos;s own <a href="https://www.paddle.com/legal/checkout-buyer-terms" rel="noopener">buyer terms</a> apply to your purchase.</p>

      <h2>The free trial</h2>
      <p>Every copy of Goalificus starts with a free {site.trialDays}-day trial with every feature. No account, email address or payment is needed. When the trial ends, Goalificus switches to read-only: you can still open, view and back up everything you entered, but you cannot add or change entries until you enter a license key. We never delete your data when a trial ends.</p>

      <h2>Your license</h2>
      <p>When you buy a Goalificus Full License for {site.price}, we grant you a personal, non-exclusive, non-transferable, lifetime license to use Goalificus Version 1.0 and all Version 1 updates. The license includes:</p>
      <ul>
        <li>Use on up to {site.computers} computers that you own or control, in any mix of Mac, Windows and Linux.</li>
        <li>Local Storage and BYO Cloud sync, with no subscription.</li>
        <li>The Goalificus User Handbook (PDF) and email support.</li>
      </ul>
      <p>You may move your license from one computer to another by removing a computer from your account or from the app. A future major version, such as Version 2, may be sold separately. Optional services that cost us money to run, such as a future Managed Cloud, may be offered as a separate subscription; they are never required to use the features included in your license.</p>

      <h2>What you may not do</h2>
      <ul>
        <li>Share, sell, rent or publish your license key, or use it on more than {site.computers} computers at once.</li>
        <li>Remove or bypass the trial, license or computer-limit checks.</li>
        <li>Copy, resell or redistribute the app, except for installing your own copies as allowed above.</li>
        <li>Reverse engineer the app, except where the law gives you that right regardless of this agreement.</li>
      </ul>
      <p>We may deactivate a license key that has been shared publicly or used against these terms, after giving notice where reasonable.</p>

      <h2>Ownership of the software</h2>
      <p>Goalificus is licensed to you, not sold. {site.company} keeps all rights, title and interest in the software, its design, text, pictures and logos, except the license rights expressly granted in these terms.</p>

      <h2>Your data</h2>
      <p>Everything you enter in Goalificus belongs to you. It is stored on your own computer, or in your own cloud storage account if you turn on BYO Cloud. We do not receive or store your Visions, Tasks, Budget figures, Journal entries or pictures. See our <Link href="/privacy">Privacy Policy</Link> for the small amount of license information the app sends us. You are responsible for keeping backups; the app includes a backup feature to help.</p>

      <h2>Third-party services</h2>
      <p>BYO Cloud uses storage services you choose, such as Google Drive, iCloud Drive, OneDrive or Dropbox. Those services are run by other companies under their own terms, and we are not responsible for their availability or for data stored with them.</p>

      <h2>Refunds</h2>
      <p>Every purchase has a {site.refundDays}-day money-back guarantee. See our <Link href="/refund-policy">Refund Policy</Link>.</p>

      <h2>Updates and support</h2>
      <p>We will provide Version 1 updates with fixes and improvements for as long as Version 1 is the current version, and email support at <Mail />. We aim to reply within two business days.</p>

      <h2>Disclaimer</h2>
      <p>Goalificus is a planning and record-keeping tool. It does not give financial, medical, fitness or legal advice. To the fullest extent the law allows, the app is provided &ldquo;as is&rdquo;, without warranties of any kind, whether express or implied, including fitness for a particular purpose. Nothing in these terms limits rights you have under consumer protection laws that cannot be waived.</p>

      <h2>Limitation of liability</h2>
      <p>To the fullest extent the law allows, {site.company} is not liable for indirect, incidental or consequential damages, or for lost data or profits, arising from your use of Goalificus. Our total liability for any claim is limited to the amount you paid for your license.</p>
      <p>Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable law, such as liability for fraud, or for death or personal injury caused by negligence.</p>

      <h2>Ending this agreement</h2>
      <p>You may stop using Goalificus at any time. If you break these terms, your license may end. Your data stays on your computer either way.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of {site.companyState}, United States, without regard to its conflict-of-law rules. This does not take away any protection you have under the consumer laws of the place where you live.</p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version. Changes do not reduce what you already paid for under an earlier version.</p>

      <h2>Contact</h2>
      <p>Goalificus is an assumed name of {site.company}, an {site.companyState} limited liability company. Email <Mail />.</p>
      <MailingAddress />
    </Doc>
  );
}

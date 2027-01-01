import type { Metadata } from "next";
import { Doc, Mail, MailingAddress } from "@/components/Doc";
import { site } from "@/lib/site";
export const metadata: Metadata = {};

export default function Page() {
  return (
    <Doc eyebrow="Legal" title="Privacy Policy">
      <p>Goalificus is built so your life plan stays yours. This policy explains what {site.company}, the company behind Goalificus, collects and why. The short version: we never receive what you write in the app.</p>
      <p>This policy covers the Goalificus website and the Goalificus app with Local Storage and BYO Cloud. If we later offer an optional Managed Cloud service, it will have its own privacy and service terms describing how it hosts, syncs, secures and retains data, and you will see them before you choose it.</p>

      <h2>What stays on your computer</h2>
      <p>Your Visions, Eras, Goals, Plans, Projects, Tasks, Agenda, Budget figures, Journal entries and pictures are stored only on your computer, or in your own Google Drive, iCloud Drive, OneDrive or Dropbox account if you turn on BYO Cloud. We cannot see or access them.</p>

      <h2>What the app sends us</h2>
      <p>To run the free trial and the {site.computers}-computer license limit, the app sends a small amount of information to our license server:</p>
      <ul>
        <li><b>During the trial:</b> a pseudonymous computer ID (a one-way code that identifies the computer without revealing anything else about it), your computer&apos;s name as set in its operating system (which may include your own name; you can change it in your computer&apos;s settings), the platform (Mac, Windows or Linux) and the app version. It does not name you or include your email address.</li>
        <li><b>After you buy:</b> the same information plus your license key, so the computer ID becomes associated with your license and we can confirm the license and show your computers in your account.</li>
      </ul>
      <p>We store the computer name when you activate a license, not for the free trial.</p>
      <p>The app also checks GitHub for newer versions. As with any internet request, GitHub receives your IP address. The app sends none of your Goalificus records with this check.</p>

      <h2>What we collect when you buy</h2>
      <p>Paddle.com, our reseller and merchant of record, handles checkout. Paddle collects your payment details, name, email address and country, and processes them under its own <a href="https://www.paddle.com/legal/privacy" rel="noopener">privacy policy</a>. Paddle shares your email address, country and order details with us so we can send your license key, provide support and process refunds. We never receive your full card details.</p>

      <h2>The website</h2>
      <p>The website does not use advertising or tracking cookies. Our hosting providers keep standard server logs, such as IP address, browser type and the pages requested, for security and to keep the site running. If you sign in to your account, we use a necessary cookie to keep you signed in.</p>

      <h2>How we use information</h2>
      <ul>
        <li>To run the trial, activate licenses and enforce the computer limit.</li>
        <li>To send your receipt, license key and important messages about your purchase.</li>
        <li>To answer support requests and process refunds.</li>
      </ul>
      <p>We do not sell or rent personal information, and we do not send marketing email unless you ask for it.</p>

      <h2>Service providers</h2>
      <p>We use Paddle for checkout, Supabase for the license server and account sign-in, Resend to send license keys and sign-in links, Google Workspace for our email, including support messages, Vercel to host this website, Cloudflare for our domain settings and GitHub for app update checks.</p>

      <h2>How long we keep it</h2>
      <p>Trial records (computer ID, platform, app version and dates) are kept so a trial cannot be restarted on the same computer. License, computer and activation records, including computers you have removed, are kept for as long as your license exists, to enforce the computer limit and handle disputes. Purchase records are kept as long as tax and accounting law requires. Account sign-in links expire after 20 minutes and sign-in sessions after 12 hours. Support emails are kept as long as needed to help you and keep a record of the request. You can ask us to delete your information at any time, subject to these needs and legal requirements.</p>

      <h2>Why we are allowed to use it</h2>
      <p>If the GDPR or a similar law applies to you, we rely on: our contract with you (licenses, license keys, your account and support); our legitimate interests (preventing repeated trials and license misuse, and keeping our services secure); and legal obligations (tax and accounting records).</p>

      <h2>Where information is processed</h2>
      <p>{site.company} is based in the United States. We and our service providers may process information in the United States and other countries, whose privacy laws may differ from those where you live.</p>

      <h2>Your choices and rights</h2>
      <p>You can ask to see, correct or delete the personal information we hold about you, or object to how we use it, by emailing <Mail />. Depending on where you live, you may have additional rights under laws such as the GDPR or state privacy laws, and we will honor them. You may also complain to the privacy or data protection authority where you live.</p>

      <h2>Children</h2>
      <p>Goalificus is not directed to children under 13, and we do not knowingly collect their personal information.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date at the top. Significant changes will be explained on this page.</p>

      <h2>Contact</h2>
      <p>{site.company}, maker of Goalificus. Email <Mail />.</p>
      <MailingAddress />
    </Doc>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Mail } from "@/components/Doc";
import { site } from "@/lib/site";
export const metadata: Metadata = { robots: { index: false } };

export default function Page() {
  return (
    <Doc eyebrow="Purchase complete" title="Thank you for buying Goalificus" updated={false}>
      <p>Your license key is on its way to the email address you used at checkout. It usually arrives within a few minutes.</p>
      <h2>Activate your license</h2>
      <ul>
        <li>Open Goalificus. If you have not installed it yet, <Link href="/download">download it here</Link>.</li>
        <li>Go to Settings, then License.</li>
        <li>Paste your license key and choose Activate.</li>
      </ul>
      <p>You can activate the same key on up to {site.computers} of your computers. Everything you entered during the trial stays exactly where it is.</p>
      <p>You can see your license and the computers using it anytime on your <Link href="/account">Account page</Link>, which you sign into with an emailed link.</p>
      <p>No email after 15 minutes? Check your spam folder, then write to <Mail />.</p>
    </Doc>
  );
}

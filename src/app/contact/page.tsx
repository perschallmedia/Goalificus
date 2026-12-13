import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Mail } from "@/components/Doc";
import { site } from "@/lib/site";
export const metadata: Metadata = {};

export default function Page() {
  return (
    <Doc eyebrow="Support" title="Contact Us" updated={false}>
      <p>Questions about Goalificus or your license? Email us for software support. We are happy to help.</p>
      <div className="card">
        <p><b>Email:</b> <Mail /></p>
        <p style={{ margin: 0 }}>We aim to reply within two business days.</p>
      </div>
      <h2>Helpful links</h2>
      <ul>
        <li><Link href="/download">Download Goalificus</Link></li>
        <li><Link href="/pricing">Pricing and licensing</Link></li>
        <li><Link href="/refund-policy">Refund Policy</Link></li>
        <li>Billing, receipt and refund questions (handled by Paddle): <a href="https://paddle.net" rel="noopener">paddle.net</a></li>
      </ul>
      <p className="fine">Goalificus is a product of {site.company}.</p>
    </Doc>
  );
}

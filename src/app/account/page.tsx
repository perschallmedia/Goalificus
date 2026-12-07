import type { Metadata } from "next";
import { Doc, Mail } from "@/components/Doc";
import { site } from "@/lib/site";
export const metadata: Metadata = { robots: { index: false } };

export default function Page() {
  return (
    <Doc eyebrow="Account" title="Your Goalificus account" updated={false}>
      <p>Your account will let you sign in with a one-time email link to see your license key, receipts and the computers using your license, and remove a computer to free a slot.</p>
      <div className="card"><p style={{ margin: 0 }}>Account sign-in opens at launch. Until then, write to <Mail /> for help with a license. You can use up to {site.computers} computers per license.</p></div>
    </Doc>
  );
}

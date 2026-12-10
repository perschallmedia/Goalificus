import type { Metadata } from "next";
import { Doc } from "@/components/Doc";
import { AccountPanel } from "@/components/AccountPanel";
export const metadata: Metadata = { robots: { index: false } };

export default function Page() {
  return (
    <Doc eyebrow="Account" title="Your Goalificus Account" updated={false}>
      <p>See your license, check which computers use it, free up a computer you no longer use, or replace a lost key.</p>
      <AccountPanel />
    </Doc>
  );
}

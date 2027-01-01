import type { Metadata } from "next";
import { Doc, Mail } from "@/components/Doc";
import { site } from "@/lib/site";
export const metadata: Metadata = {};

export default function Page() {
  return (
    <Doc date="December 13, 2026" eyebrow="Legal" title="Refund Policy">
      <div className="card">
        <p style={{ margin: 0 }}><b>{site.refundDays}-day money-back guarantee.</b> If Goalificus is not right for you, ask for a full refund within {site.refundDays} days of your purchase. No questions asked.</p>
      </div>

      <h2>How to ask for a refund</h2>
      <ul>
        <li>Reply to your Goalificus receipt email, or visit <a href="https://paddle.net" rel="noopener">paddle.net</a> and look up your order, or</li>
        <li>Email us at <Mail /> with the email address you used to buy.</li>
      </ul>
      <p>Our reseller Paddle.com processes refunds to your original payment method. Refunds usually appear within 5 to 10 business days, depending on your bank.</p>

      <h2>What happens to your license</h2>
      <p>When a refund is issued, the license key is deactivated and Goalificus returns to read-only on your computers. Your data is never deleted, and you can still view and back it up.</p>

      <h2>After {site.refundDays} days</h2>
      <p>After {site.refundDays} days we may still issue a refund where the app does not work as described and we cannot fix the problem, or where the law requires it. Nothing in this policy limits any mandatory consumer protection, cancellation, withdrawal or refund rights you have under the law where you live.</p>

      <h2>Try before you buy</h2>
      <p>Every download includes a free {site.trialDays}-day trial with every feature, so you can be sure Goalificus fits before you pay.</p>
    </Doc>
  );
}

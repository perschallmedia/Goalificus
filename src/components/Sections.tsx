import Link from "next/link";
import { site } from "@/lib/site";
import { TryButton, BuyLink } from "./Buttons";

export function Pricing({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">Pricing</div>
          <H>Try it free. Keep it for {site.price}.</H>
          <p>{site.trialDays} days free with no account or email. After that, your data stays safe in read-only mode until you buy.</p>
        </div>
        <div className="price">
          <div className="plan">
            <h3>Free Trial</h3>
            <div className="amt">$0 <small>for {site.trialDays} days</small></div>
            <p className="sub">Every feature. No account, email or credit card.</p>
            <ul>
              <li>The complete app on Mac, Windows or Linux</li>
              <li>Sample Vision to explore</li>
              <li>The complete User Handbook (PDF)</li>
              <li>Read-only after {site.trialDays} days, nothing deleted</li>
            </ul>
            <Link className="btn" href="/download">Start Free Trial</Link>
          </div>
          <div className="plan best" id="buy">
            <span className="tag">Best Value</span>
            <h3>Goalificus Full License</h3>
            <div className="amt">{site.price} <small>one time</small></div>
            <p className="sub">Lifetime license for personal use.</p>
            <ul>
              <li>Install on up to {site.computers} of your computers</li>
              <li>Local Storage and BYO Cloud sync, no subscription</li>
              <li>All Version 1 updates included</li>
              <li>The complete User Handbook (PDF)</li>
              <li>Email support</li>
            </ul>
            {site.checkoutLive ? (
              <a className="btn pri" href="#buy" data-paddle-checkout>Buy Now for {site.price}</a>
            ) : (
              <>
                <span className="btn pri" aria-disabled="true">Buy Now for {site.price}</span>
                <span className="soon">Checkout opens at launch. Start your free trial today.</span>
              </>
            )}
          </div>
        </div>
        <p className="fine" style={{ textAlign: "center", marginTop: 22 }}>
          Secure checkout by Paddle. {site.refundDays}-day money-back guarantee. Email is asked only at purchase, for your receipt and license key.
          <br />Optional Managed Cloud with monthly billing is planned for a future update.
        </p>
      </div>
    </section>
  );
}

const reasons = [
  ["Replaces a to-do app and a budget app", `Todoist Pro and YNAB together cost $169 a year. Goalificus costs ${site.price} once.`],
  ["Pays for itself in about six weeks", "Compared with those two subscriptions, the license is covered before your second month ends."],
  ["Helps you follow through", "Every Task traces to a Goal and your Vision, so you can see what matters today and drop busy work."],
  ["Fewer missed bills", "Bills and paydays appear on the same Agenda as your Tasks, so due dates are hard to miss."],
  ["No sync fees for your own cloud", `Sync across ${site.computers} computers through your own Google Drive, iCloud Drive, OneDrive or Dropbox at no extra cost.`],
  ["Learn it in an afternoon", "An illustrated User Handbook walks through every tab, step by step."],
];

export function Reasons() {
  return (
    <section>
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">Why it pays for itself</div>
          <h2>What {site.price} replaces</h2>
          <p>Real costs and real habits, not promises.</p>
        </div>
        <div className="reasons">
          {reasons.map(([t, d]) => (
            <div className="r" key={t}>
              <div className="ck" aria-hidden="true">✓</div>
              <div><h3>{t}</h3><p>{d}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Cell = "y" | "n" | "Partial" | "Build it yourself";
const rows: [string, Cell, Cell, Cell, Cell, Cell][] = [
  ["Vision, Eras and Goals linked to every Task", "y", "n", "n", "Build it yourself", "n"],
  ["Tree View tracing Tasks back to Goals", "y", "n", "n", "n", "n"],
  ["Mind, Body and Life balance", "y", "n", "n", "Build it yourself", "n"],
  ["Projects with Phases and blockers", "y", "Partial", "Partial", "Build it yourself", "n"],
  ["Calendar and recurring Tasks", "y", "y", "y", "Partial", "n"],
  ["Household Budget with bills and savings", "y", "n", "n", "Build it yourself", "y"],
  ["Bills appear as reminders in your Agenda", "y", "n", "n", "n", "n"],
  ["Journal linked to Goals and Tasks", "y", "n", "n", "Build it yourself", "n"],
  ["Sync through your own Google Drive, iCloud Drive, OneDrive or Dropbox", "y", "n", "n", "n", "n"],
  ["No account, data stays on your computer", "y", "n", "n", "n", "n"],
];
function C({ v, us }: { v: Cell; us?: boolean }) {
  const cls = us ? "us " : "";
  if (v === "y") return <td className={cls + "y"}><span aria-hidden="true">✓</span><span className="skip">Yes</span></td>;
  if (v === "n") return <td className={cls + "n"}><span aria-hidden="true">—</span><span className="skip">No</span></td>;
  return <td className={cls}><span className="pt">{v}</span></td>;
}

export function Compare() {
  return (
    <section className="band" id="compare">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">Compare</div>
          <h2>How Goalificus compares</h2>
          <p>Other apps do one job well. Goalificus connects them all.</p>
        </div>
        <div className="cmpwrap">
          <table className="cmp">
            <thead>
              <tr><th scope="col">Feature</th><th scope="col" className="us">Goalificus</th><th scope="col">Todoist</th><th scope="col">TickTick</th><th scope="col">Notion</th><th scope="col">YNAB</th></tr>
            </thead>
            <tbody>
              {rows.map(([f, ...v]) => (
                <tr key={f}><td>{f}</td><C v={v[0]} us /><C v={v[1]} /><C v={v[2]} /><C v={v[3]} /><C v={v[4]} /></tr>
              ))}
              <tr><td>Price</td><td className="us"><b style={{ color: "var(--g)" }}>{site.price} once</b></td><td>$60 / year</td><td>$49.99 / year</td><td>$120 / year</td><td>$109 / year</td></tr>
            </tbody>
          </table>
        </div>
        <p className="note">Prices are each company&apos;s standard US annual plan as listed in December 2026: Todoist Pro, TickTick Premium, Notion Plus and YNAB.</p>
      </div>
    </section>
  );
}

const faqs = [
  ["Where is my data stored?", "On your own computer, or in your own Google Drive, iCloud Drive, OneDrive or Dropbox account with BYO Cloud. Goalificus never needs its own account."],
  ["What happens when the trial ends?", "Goalificus switches to read-only. Every entry is kept, and you can still view and back it up. Buy a license to keep adding and editing."],
  ["Can I bring my plans from another app?", "Not from other apps yet. Version 1.0 cannot import calendar events from Google Calendar, Apple Calendar or similar apps. We plan to add calendar import in a future update. For now, you can start from the built-in sample Vision roadmap and edit it."],
  ["Is it a subscription?", `No. You pay ${site.price} once for Local Storage or BYO Cloud and keep Goalificus Version 1.0 and its updates.`],
  ["How many computers can I use?", `One license covers up to ${site.computers} of your own computers, in any mix of Mac, Windows and Linux. You can move a license to a new computer at any time.`],
  ["What if it is not right for me?", `Every purchase has a ${site.refundDays}-day money-back guarantee. See the Refund Policy for details.`],
];

export function Faq() {
  return (
    <section id="questions">
      <div className="wrap">
        <div className="head" style={{ marginBottom: 36 }}><h2 style={{ fontSize: 40 }}>Questions</h2></div>
        <div className="faq">
          {faqs.map(([q, a]) => (
            <div className="q" key={q}><h3>{q}</h3><p>{a}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <div className="final">
      <h2>Start building your Vision today</h2>
      <p>Download Goalificus free for {site.trialDays} days. No account, email or credit card required.</p>
      <div className="ctas"><TryButton /><BuyLink /></div>
    </div>
  );
}

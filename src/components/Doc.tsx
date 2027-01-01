import { site } from "@/lib/site";
export function Doc({ eyebrow, title, children, updated = true, date = site.lastUpdated }: { eyebrow: string; title: string; children: React.ReactNode; updated?: boolean; date?: string }) {
  return (
    <article className="doc">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {updated ? <p className="updated">Last updated {date}</p> : <div style={{ height: 24 }} />}
      {children}
    </article>
  );
}
export function MailingAddress() {
  return (
    <p>
      Mailing address:<br />
      {site.company}<br />
      c/o Northwest Registered Agent Service, Inc.<br />
      2501 Chatham Rd Ste N<br />
      Springfield, IL 62704-4188<br />
      United States
    </p>
  );
}
export function Mail() {
  return <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;
}

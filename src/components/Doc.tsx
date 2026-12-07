import { site } from "@/lib/site";
export function Doc({ eyebrow, title, children, updated = true }: { eyebrow: string; title: string; children: React.ReactNode; updated?: boolean }) {
  return (
    <article className="doc">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {updated ? <p className="updated">Last updated {site.lastUpdated}</p> : <div style={{ height: 24 }} />}
      {children}
    </article>
  );
}
export function Mail() {
  return <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;
}

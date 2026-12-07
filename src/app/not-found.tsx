import Link from "next/link";
export default function NotFound() {
  return (
    <article className="doc" style={{ textAlign: "center" }}>
      <div className="eyebrow">Page not found</div>
      <h1>This page is not on the map</h1>
      <p>Let&apos;s get you back to your Vision.</p>
      <p style={{ marginTop: 24 }}><Link className="btn pri" href="/">Go to the home page</Link></p>
    </article>
  );
}

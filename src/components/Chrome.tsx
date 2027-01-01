import Link from "next/link";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <div className="wrap">
      <nav className="nav" aria-label="Main">
        <Link href="/" className="logo" aria-label="Goalificus home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/app-logo.png" alt="Goalificus" width={176} height={46} />
        </Link>
        <ul>
          <li><Link href="/#system">How It Works</Link></li>
          <li><Link href="/#features">Features</Link></li>
          <li><Link href="/pricing">Pricing</Link></li>
          <li><Link href="/#compare">Compare</Link></li>
          <li><Link href="/download">Download</Link></li>
          <li><Link href="/#questions">Questions</Link></li>
        </ul>
        <div className="nav-cta">
          <Link className="nav-signin" href="/account" data-testid="nav-signin">Sign In</Link>
          <Link className="btn pri sm" href="/pricing">Buy for {site.price}</Link>
        </div>
      </nav>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="row">
          <Link href="/" aria-label="Goalificus home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/app-logo.png" alt="Goalificus" width={115} height={30} />
          </Link>
          <nav aria-label="Footer">
            <Link href="/#features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/download">Download</Link>
            <Link href="/account">Account</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/refund-policy">Refund Policy</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <span>© 2026–2027 {site.company}</span>
        </div>
        <p className="legal">
          Goalificus is a product of {site.company}. Orders are processed by Paddle.com, our reseller and merchant of record.
        </p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { site } from "@/lib/site";

export function TryButton() {
  return <Link className="btn pri" href="/download">Try It Free for {site.trialDays} Days</Link>;
}
export function BuyLink({ className = "btn" }: { className?: string }) {
  return <Link className={className} href="/pricing#buy">Buy Now for {site.price}</Link>;
}

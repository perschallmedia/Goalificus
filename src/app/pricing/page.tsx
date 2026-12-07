import type { Metadata } from "next";
import { Pricing, Reasons, Faq } from "@/components/Sections";
export const metadata: Metadata = { description: "Try Goalificus free for 7 days, then $19.99 once. No subscription for Local Storage or BYO Cloud." };
export default function Page() { return <><Pricing headingLevel="h1" /><Reasons /><Faq /></>; }

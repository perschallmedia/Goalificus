import type { Metadata } from "next";
import { Download } from "@/components/Download";
import { Faq } from "@/components/Sections";
export const metadata: Metadata = { description: "Download Goalificus for Mac, Windows or Linux. Every download starts as a free 7-day trial." };
export default function Page() { return <><Download headingLevel="h1" /><Faq /></>; }

"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

type OS = "mac" | "windows" | "linux";
const icons: Record<OS, React.ReactNode> = {
  mac: <svg viewBox="0 0 24 24" fill="#f2f1f7" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" /></svg>,
  windows: <svg viewBox="0 0 24 24" fill="#5db6f5" aria-hidden="true"><path d="M3 5.5l7.5-1v7H3zM11.5 4.3L21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.3z" /></svg>,
  linux: <svg viewBox="0 0 24 24" fill="none" stroke="#f39a3b" strokeWidth="1.6" aria-hidden="true"><path d="M12 2.5c-2.2 0-3.3 2-3.3 4.3 0 1.6.4 2.6-.6 4.1-1.3 1.9-3.4 4.3-3.4 6.7 0 .9.4 1.7 1.1 2 1 .5 2.1-.3 3-.3h6.4c.9 0 2 .8 3 .3.7-.3 1.1-1.1 1.1-2 0-2.4-2.1-4.8-3.4-6.7-1-1.5-.6-2.5-.6-4.1 0-2.3-1.1-4.3-3.3-4.3z" /><circle cx="10.5" cy="7" r=".6" fill="#f39a3b" /><circle cx="13.5" cy="7" r=".6" fill="#f39a3b" /><path d="M10.6 9.2c.8.6 2 .6 2.8 0" /></svg>,
};
const info: Record<OS, { name: string; req: [string, string]; label: string; alt: string }> = {
  mac: { name: "macOS", req: ["macOS 13 or later", "Apple Silicon and Intel"], label: "Download for Mac (.dmg)", alt: "Version 1.0 Installer" },
  windows: { name: "Windows", req: ["Windows 10 or 11", "64-bit"], label: "Download for Windows (.exe)", alt: "Version 1.0 Installer" },
  linux: { name: "Linux", req: ["Ubuntu 24.04 or later, or a supported Fedora", "64-bit"], label: "Download for Linux (.AppImage)", alt: "Also available as .deb" },
};

function detect(): OS | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/iPhone|iPad|Android/i.test(ua)) return null;
  if (/Mac/i.test(ua)) return "mac";
  if (/Win/i.test(ua)) return "windows";
  if (/Linux|X11/i.test(ua)) return "linux";
  return null;
}

export function Download({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [mine, setMine] = useState<OS | null>(null);
  useEffect(() => setMine(detect()), []);
  const H = headingLevel;
  return (
    <section className="band" id="download">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">Download</div>
          <H>Install Goalificus on your computer</H>
          <p>Every download starts as a free {site.trialDays}-day trial with no account or email. Enter your license key at any time to unlock the full app.</p>
        </div>
        <div className="grid3">
          {(Object.keys(info) as OS[]).map((os) => {
            const url = site.downloads[os];
            return (
              <div className={"os" + (mine === os ? " mine" : "")} key={os}>
                {mine === os && <span className="yours">Your computer</span>}
                {icons[os]}
                <h3>{info[os].name}</h3>
                <p className="req">{info[os].req[0]}<br />{info[os].req[1]}</p>
                {url ? (
                  <a className="btn pri" href={url}>{info[os].label}</a>
                ) : (
                  <span className="btn pri" aria-disabled="true">{info[os].label}</span>
                )}
                <span className="alt">{url ? info[os].alt : "Available at launch"}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

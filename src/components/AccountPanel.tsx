"use client";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/lib/site";

type Computer = { id: string; name: string; platform: "mac" | "windows" | "linux"; app_version: string | null; first_seen: string; last_seen: string };
type License = { id: string; key_hint: string; status: "active" | "refunded" | "revoked"; computer_limit: number; purchased_at: string; computers: Computer[] };
type View = { ok: true; email: string; licenses: License[] };
type Reply = { ok: boolean; error?: string; session?: string; key?: string; emailed?: boolean; email?: string; licenses?: License[] };

const KEY = "gf_account_session";
const PLATFORM = { mac: "Mac", windows: "Windows", linux: "Linux" } as const;
const STATUS = { active: "Active", refunded: "Refunded", revoked: "Turned Off" } as const;

async function call(body: Record<string, unknown>): Promise<Reply> {
  try {
    const r = await fetch(site.accountApi, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return (await r.json()) as Reply;
  } catch {
    return { ok: false, error: "network" };
  }
}

function day(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function AccountPanel() {
  const [stage, setStage] = useState<"loading" | "signin" | "sent" | "account">("loading");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [newKey, setNewKey] = useState<{ key: string; emailed: boolean } | null>(null);

  const signOutLocal = useCallback((message?: string) => {
    sessionStorage.removeItem(KEY);
    setView(null); setNewKey(null); setStage("signin");
    if (message) setNote(message);
  }, []);

  const load = useCallback(async (session: string) => {
    const r = await call({ action: "view", session });
    if (r.ok && r.licenses && r.email) { setView({ ok: true, email: r.email, licenses: r.licenses }); setStage("account"); }
    else signOutLocal(r.error === "network" ? "We could not reach the license server. Please try again." : "Your sign-in has ended. Please sign in again.");
  }, [signOutLocal]);

  useEffect(() => {
    // A sign-in link arrives as /account#link=<token>; it may open in a fresh tab or this one.
    function start() {
      const m = window.location.hash.match(/link=([a-f0-9]{64})/);
      if (m) {
        history.replaceState(null, "", window.location.pathname);
        setStage("loading"); setNote(null);
        call({ action: "open", link: m[1] }).then((r) => {
          if (r.ok && r.session) { sessionStorage.setItem(KEY, r.session); load(r.session); }
          else signOutLocal("That sign-in link has expired or was already used. Enter your email to get a new one.");
        });
        return;
      }
      const s = sessionStorage.getItem(KEY);
      if (s) load(s); else setStage("signin");
    }
    start();
    window.addEventListener("hashchange", start);
    return () => window.removeEventListener("hashchange", start);
  }, [load, signOutLocal]);

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setNote(null);
    const r = await call({ action: "send_link", email });
    setBusy(false);
    if (r.ok) setStage("sent");
    else setNote(r.error === "bad_email" ? "Please enter a valid email address." : "Something went wrong. Please try again in a moment.");
  }

  async function removeComputer(c: Computer) {
    if (!window.confirm(`Remove "${c.name}" from your license? Goalificus on that computer will ask for the key again. Its plans and data stay on the computer.`)) return;
    const s = sessionStorage.getItem(KEY); if (!s) return signOutLocal();
    setBusy(true);
    const r = await call({ action: "remove_computer", session: s, device_row_id: c.id });
    setBusy(false);
    if (r.error === "not_signed_in") return signOutLocal("Your sign-in has ended. Please sign in again.");
    setNote(r.ok ? `${c.name} was removed. That slot is free again.` : "That computer could not be removed. Please refresh and try again.");
    load(s);
  }

  async function replaceKey(l: License) {
    if (!window.confirm("Replace your license key? Your current key stops working right away, and each computer that uses it will need the new key. Your plans and data are not affected.")) return;
    const s = sessionStorage.getItem(KEY); if (!s) return signOutLocal();
    setBusy(true);
    const r = await call({ action: "replace_key", session: s, license_id: l.id });
    setBusy(false);
    if (r.error === "not_signed_in") return signOutLocal("Your sign-in has ended. Please sign in again.");
    if (r.ok && r.key) { setNewKey({ key: r.key, emailed: !!r.emailed }); setNote(null); load(s); }
    else setNote(r.error === "too_many" ? "This key was already replaced several times today. Please write to support for help." : "The key could not be replaced. Please try again.");
  }

  async function signOut() {
    const s = sessionStorage.getItem(KEY);
    if (s) await call({ action: "sign_out", session: s });
    signOutLocal("You are signed out.");
  }

  if (stage === "loading") return <div className="card acct" data-testid="acct-loading"><p className="acct-muted">Loading your account...</p></div>;

  if (stage === "signin") return (
    <div className="card acct" data-testid="acct-signin">
      <h2>Sign In</h2>
      <p>Enter the email address you used to buy Goalificus. We will email you a sign-in link. No password needed.</p>
      <form onSubmit={sendLink} className="acct-form">
        <label htmlFor="acct-email" className="acct-label">Email Address</label>
        <div className="acct-row">
          <input id="acct-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="acct-input" data-testid="acct-email" />
          <button type="submit" className="btn pri" disabled={busy} data-testid="acct-send">{busy ? "Sending..." : "Email Me a Link"}</button>
        </div>
      </form>
      {note && <p className="acct-note" role="status">{note}</p>}
    </div>
  );

  if (stage === "sent") return (
    <div className="card acct" data-testid="acct-sent">
      <h2>Check Your Email</h2>
      <p>If <b>{email}</b> has a Goalificus license, a sign-in link is on its way. It works once and expires in 20 minutes.</p>
      <p className="acct-muted">Nothing after a few minutes? Check your spam folder, make sure this is the email you used at checkout, or write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
      <button type="button" className="btn sm" onClick={() => { setStage("signin"); setNote(null); }}>Use a Different Email</button>
    </div>
  );

  return (
    <div data-testid="acct-view">
      <div className="acct-head">
        <p className="acct-muted">Signed in as <b>{view?.email}</b></p>
        <button type="button" className="btn sm" onClick={signOut} data-testid="acct-signout">Sign Out</button>
      </div>
      {note && <p className="acct-note" role="status">{note}</p>}
      {newKey && (
        <div className="card acct acct-newkey" data-testid="acct-newkey">
          <h2>Your New License Key</h2>
          <div className="acct-key">{newKey.key}</div>
          <p>{newKey.emailed ? "We also emailed it to you." : "Copy it now. The email could not be sent, so this is the only place it appears."} On each computer, open Goalificus, go to Settings, then License, paste the key and choose Activate.</p>
          <button type="button" className="btn sm" onClick={() => navigator.clipboard?.writeText(newKey.key)}>Copy Key</button>
        </div>
      )}
      {view?.licenses.length === 0 && <div className="card acct"><p>No licenses are linked to this email yet.</p></div>}
      {view?.licenses.map((l) => (
        <div className="card acct" key={l.id} data-testid="acct-license">
          <div className="acct-lhead">
            <h2>Goalificus License</h2>
            <span className={`acct-badge ${l.status}`}>{STATUS[l.status]}</span>
          </div>
          <dl className="acct-facts">
            <div><dt>Key Ends In</dt><dd className="mono">{l.key_hint}</dd></div>
            <div><dt>Purchased</dt><dd>{day(l.purchased_at)}</dd></div>
            <div><dt>Computers</dt><dd>{l.computers.length} of {l.computer_limit} in use</dd></div>
          </dl>
          <h3>Computers Using This License</h3>
          {l.computers.length === 0 ? <p className="acct-muted">None yet. Activate Goalificus in Settings, then License.</p> : (
            <ul className="acct-list">
              {l.computers.map((c) => (
                <li key={c.id} data-testid="acct-computer">
                  <div>
                    <b>{c.name}</b>
                    <span className="acct-muted acct-meta">{PLATFORM[c.platform]}{c.app_version ? `, version ${c.app_version}` : ""}. Added {day(c.first_seen)}, last seen {day(c.last_seen)}.</span>
                  </div>
                  <button type="button" className="btn sm" disabled={busy} onClick={() => removeComputer(c)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
          {l.status === "active" ? (
            <div className="acct-lost">
              <h3>Lost Your Key?</h3>
              <p className="acct-muted">For security, we keep only the last five characters of your key. If you lost the email with your key, replace it here. The new key is shown on this page and emailed to you.</p>
              <button type="button" className="btn sm" disabled={busy} onClick={() => replaceKey(l)} data-testid="acct-replace">Replace My Key</button>
            </div>
          ) : (
            <p className="acct-muted">This license was {l.status === "refunded" ? "refunded" : "turned off"} and can no longer be activated. Questions? Write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
          )}
        </div>
      ))}
    </div>
  );
}

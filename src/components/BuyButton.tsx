"use client";
import Script from "next/script";
import { useState } from "react";
import { site, paddle } from "@/lib/site";

type PaddleJs = {
  Environment: { set: (env: string) => void };
  Initialize: (opts: { token: string }) => void;
  Checkout: { open: (opts: Record<string, unknown>) => void };
};
declare global { interface Window { Paddle?: PaddleJs } }

let ready = false;
function init() {
  const P = window.Paddle;
  if (!P || ready) return;
  if (paddle.env === "sandbox") P.Environment.set("sandbox");
  P.Initialize({ token: paddle.clientToken });
  ready = true;
}

export function BuyButton() {
  const [loaded, setLoaded] = useState(false);
  function open() {
    init();
    window.Paddle?.Checkout.open({
      items: [{ priceId: paddle.priceId, quantity: 1 }],
      settings: { displayMode: "overlay", theme: "dark", locale: "en", allowLogout: true, successUrl: `${window.location.origin}/thank-you` },
    });
  }
  return (
    <>
      <Script src="https://cdn.paddle.com/paddle/v2/paddle.js" strategy="afterInteractive" onReady={() => { init(); setLoaded(true); }} />
      <button type="button" className="btn pri" onClick={open} disabled={!loaded} data-testid="buy-now">Buy Now for {site.price}</button>
      {paddle.env === "sandbox" && <span className="soon" data-testid="test-mode">Test mode: use card 4242 4242 4242 4242, any future date and any CVC.</span>}
    </>
  );
}

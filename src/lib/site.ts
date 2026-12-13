// Central settings for the Goalificus website.
export const site = {
  name: "Goalificus",
  url: "https://goalificus.com",
  // Account page server (Goalificus license server on Supabase).
  accountApi: "https://exskvrnqznaymfmnfghr.supabase.co/functions/v1/account",
  company: "Seeravora LLC",
  companyState: "Illinois",
  supportEmail: "support@goalificus.com",
  price: "$19.99",
  trialDays: 7,
  computers: 3,
  refundDays: 14,
  // Checkout turns on when the Paddle settings below are present (see paddle).
  checkoutLive: Boolean(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN?.trim() && process.env.NEXT_PUBLIC_PADDLE_PRICE_ID?.trim()),
  // Filled in when the signed installers are published.
  downloads: {
    mac: null as string | null,
    windows: null as string | null,
    linux: null as string | null,
  },
  lastUpdated: "December 13, 2026",
};

// Paddle checkout settings come from Vercel environment variables.
export const paddle = {
  env: (process.env.NEXT_PUBLIC_PADDLE_ENV?.trim() === "production" ? "production" : "sandbox") as "production" | "sandbox",
  clientToken: (process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ?? "").trim(),
  priceId: (process.env.NEXT_PUBLIC_PADDLE_PRICE_ID ?? "").trim(),
};

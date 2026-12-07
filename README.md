# Goalificus Website

The public website for Goalificus at goalificus.com. Goalificus is a product of Seeravora LLC.

Built with Next.js (App Router). Pages: Home, Pricing, Download, Terms, Privacy, Refund Policy, Contact, Thank You and Account.

## Run locally

    npm install
    npm run dev

## Settings

Price, trial length, computer limit, support email and installer links live in `src/lib/site.ts`.
Set `checkoutLive` to `true` once Paddle approves the domain and checkout is connected.

## Static preview build

    STATIC_EXPORT=1 npm run build   # writes ./out

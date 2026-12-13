// Central settings for the Goalificus website.
export const site = {
  name: "Goalificus",
  url: "https://goalificus.com",
  company: "Seeravora LLC",
  companyState: "Illinois",
  supportEmail: "support@goalificus.com",
  price: "$19.99",
  trialDays: 7,
  computers: 3,
  refundDays: 14,
  // Turned on once Paddle approves the domain and checkout is connected.
  checkoutLive: false,
  // Filled in when the signed installers are published.
  downloads: {
    mac: null as string | null,
    windows: null as string | null,
    linux: null as string | null,
  },
  lastUpdated: "December 13, 2026",
};

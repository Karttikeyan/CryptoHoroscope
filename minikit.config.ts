const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "http://localhost:3000";

/**
 * MiniApp configuration object. Must follow the mini app manifest specification.
 *
 * @see {@link https://docs.base.org/mini-apps/features/manifest}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "eyJmaWQiOjM0MTAxMywidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweEFDM2E4OUVBOWRBNTY3ZTg2RTk3RkVlODE1YjkwYjgwNGRkMmZjNTUifQ",
    payload: "eyJkb21haW4iOiJjcnlwdG9ob3Jvc2NvcGUubG9jYWwifQ",
    signature: "MHhmNThlOTMyMmMzYTYwZTJhNjIxYTVlMjNmOTFjYjFhYWJmZTVmMDg3MzI5NmFhYjU5YmRkMDAzYzQ4OGJhMGE2MzdiOWUwMzcwMjMwMTY2ZjQ3ZTc3YmI2ZTI2NjQ5OTk5YjFmZDBkZWY2OTkzNTg3ZTQ4MjJiYmRkNzI1Zjc5ODFi",
  },
  baseBuilder: {
    ownerAddress: "",
  },
  miniapp: {
    version: "1",
    name: "CryptoHoroscope",
    subtitle: "",
    description: "",
    screenshotUrls: [],
    iconUrl: `${ROOT_URL}/icon.png`,
    splashImageUrl: `${ROOT_URL}/splash.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "utility",
    tags: ["example"],
    heroImageUrl: `${ROOT_URL}/hero.png`,
    tagline: "",
    ogTitle: "",
    ogDescription: "",
    ogImageUrl: `${ROOT_URL}/hero.png`,
  },
} as const;

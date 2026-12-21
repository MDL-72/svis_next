// Public publisher ID, not a credential. Keep public/ads.txt in sync.
export const ADSENSE_PUBLISHER_ID = "pub-8642026678974232";

export function adsenseOwnershipMetadata(environment?: string) {
  // Never associate a preview deployment with the production publisher.
  if (environment === "preview") return {};
  return {
    other: {
      "google-adsense-account": `ca-${ADSENSE_PUBLISHER_ID}`,
    },
  };
}

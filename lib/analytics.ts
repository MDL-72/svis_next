type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  [key: `ga-disable-${string}`]: boolean;
};

const origin = "https://www.springofvirtue.com";

export function supportsAnalytics(id: string, host: string) {
  return /^G-[A-Z0-9]{10}$/.test(id) &&
    (host === origin || host === "https://springofvirtue.com");
}

export function createPageTracker() {
  let loaded = false;
  let lastPath: string | null = null;

  return function track(
    id: string, allowed: boolean, pages: Record<string, string>, path: string | null,
    browser: AnalyticsWindow = window as AnalyticsWindow,
  ) {
    if (!supportsAnalytics(id, browser.location.origin)) return;
    const enabled = allowed && !!path && Object.hasOwn(pages, path);
    browser[`ga-disable-${id}`] = !enabled;
    if (!enabled || !path) {
      lastPath = null;
      return;
    }
    if (path === lastPath) return;
    lastPath = path;

    // Only public routes and editorial labels supplied by the server.
    const page = { page_location: origin + path, page_title: pages[path], page_referrer: "" };
    browser.dataLayer ??= [];
    // The Google tag consumes arguments objects on its queue.
    function gtag(..._args: unknown[]) { browser.dataLayer!.push(arguments); }
    if (!loaded) {
      gtag("consent", "default", {
        analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      });
      gtag("js", new Date());
      gtag("config", id, {
        ...page, send_page_view: false, cookie_domain: "none", cookie_prefix: "svis",
        allow_google_signals: false, allow_ad_personalization_signals: false,
      });
      const tag = browser.document.createElement("script");
      tag.async = true;
      tag.referrerPolicy = "no-referrer";
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      browser.document.head.appendChild(tag);
      loaded = true;
    }
    gtag("event", "page_view", { ...page, send_to: id });
  };
}

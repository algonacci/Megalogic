// Keep this file name neutral too: a blocked script would take the page's other scripts with it.
const CONTAINER = "GTM-K27DZ936";
const NO_ANALYTICS_STORAGE = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

if (typeof window !== "undefined" && window.location.hostname === "megalogic.id") {
  const page = window as Window & { dataLayer?: unknown[] };
  const layer = (page.dataLayer ??= []);
  // Google reads consent commands only as an arguments object, not as an array.
  const command: (...args: unknown[]) => void = function () {
    layer.push(arguments);
  };
  const ads = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  command("consent", "default", { ...ads, analytics_storage: "granted" });
  command("consent", "default", { ...ads, analytics_storage: "denied", region: NO_ANALYTICS_STORAGE });
  layer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTAINER}`;
  document.head.append(script);
}

export {};

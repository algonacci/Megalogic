// Keep this file name neutral: ad blockers drop scripts named after tracking or WhatsApp.
type Params = Record<string, string>;
type TagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

const COMMERCIAL = /^\/(?:en\/)?(?:contact|pricing|solusi\/[^/]+|solutions\/[^/]+)\/?$/;

export function track(event: string, params: Params) {
  const page = window as TagWindow;
  const data = { page_path: window.location.pathname, ...params };
  (page.dataLayer ??= []).push({ event, ...data });
  page.gtag?.("event", event, data);
}

/** Returns what a link leads to, without the prefilled message, email address or query string. */
export function describeLink(href: string, page: string) {
  const url = new URL(href, page);
  if (/^(?:wa\.me|api\.whatsapp\.com)$/.test(url.hostname)) return { event: "wa_click" };
  if (url.protocol === "mailto:") return { event: "cta_click", destination: "email" };
  if (url.origin === new URL(page).origin && COMMERCIAL.test(url.pathname + url.hash)) {
    return { event: "cta_click", destination: url.pathname + url.hash };
  }
  return null;
}

function place(link: Element) {
  const area = link.closest<HTMLElement>("[data-track-location], header, nav, footer, aside, section");
  return area?.dataset.trackLocation || area?.id || area?.getAttribute("aria-labelledby") || area?.tagName.toLowerCase() || "page";
}

if (typeof document !== "undefined") {
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    const found = link && describeLink(link.href, window.location.href);
    // Links with hreflang switch the language or open the blog.
    if (!found || (found.destination && link.hreflang)) return;
    const cta_location = place(link);
    if (found.destination) return track(found.event, { cta_location, destination: found.destination });
    const label = link.dataset.trackLabel || link.getAttribute("aria-label") || link.querySelector("h2, h3")?.textContent || link.textContent || "";
    track(found.event, { cta_location, cta_label: label.replace(/\s+/g, " ").trim().slice(0, 80) });
  });
}

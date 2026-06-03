// ── Pixel Meta ────────────────────────────────────────────────────────────────
const PIXEL_ID = "2204686290362789";

// ── Checkout URLs ─────────────────────────────────────────────────────────────
export const CHECKOUT_BASIC = "https://pay.cakto.com.br/iu7f66t_894607";
export const CHECKOUT_COMPLETE = "https://pay.cakto.com.br/nh6qf6n_894610";

// ── UTM keys ──────────────────────────────────────────────────────────────────
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

type UTMKey = (typeof UTM_KEYS)[number];
type UTMMap = Partial<Record<UTMKey, string>>;

const UTM_STORAGE_KEY = "rainha_utms";

// ── fbq global type ───────────────────────────────────────────────────────────
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fbq?: (...args: any[]) => void;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// UTM capture & persistence
// ─────────────────────────────────────────────────────────────────────────────

/** Read UTMs from the current URL, merge with stored ones, persist. */
export function captureAndSaveUTMs(): void {
  const params = new URLSearchParams(window.location.search);
  const fresh: UTMMap = {};

  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val) fresh[key] = val;
  }

  const existing = getSavedUTMs();
  const merged: UTMMap =
    Object.keys(fresh).length > 0 ? { ...existing, ...fresh } : existing;

  if (Object.keys(fresh).length > 0) {
    localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  }

  // Debug console
  console.group(
    "%c[Rainha Tracking] Inicialização",
    "color:#ff2e88;font-weight:bold;font-size:13px"
  );
  console.log(
    "✅ Pixel Meta carregado:",
    !!window.fbq,
    `(ID: ${PIXEL_ID})`
  );
  console.log("✅ PageView: disparado automaticamente via pixel base");
  console.log(
    "📦 UTMs na URL:",
    Object.keys(fresh).length > 0 ? fresh : "(nenhuma)"
  );
  console.log("💾 UTMs salvas (localStorage):", merged);
  console.groupEnd();
}

/** Retrieve persisted UTMs. */
export function getSavedUTMs(): UTMMap {
  try {
    const raw = localStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UTMMap) : {};
  } catch {
    return {};
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Checkout URL builder
// ─────────────────────────────────────────────────────────────────────────────

/** Append stored UTMs to a Cakto checkout URL. */
export function buildCheckoutUrl(base: string): string {
  const utms = getSavedUTMs();
  let url: URL;

  try {
    url = new URL(base);
  } catch {
    return base;
  }

  for (const [key, val] of Object.entries(utms)) {
    if (val) url.searchParams.set(key, val);
  }

  const final = url.toString();
  console.log(
    "%c[Rainha Tracking] URL final → checkout:",
    "color:#ff2e88;font-weight:bold",
    final
  );
  return final;
}

// ─────────────────────────────────────────────────────────────────────────────
// Meta Pixel events
// ─────────────────────────────────────────────────────────────────────────────

let _viewContentFired = false;

/** Fire ViewContent once (when pricing section enters viewport). */
export function trackViewContent(): void {
  if (_viewContentFired) return;
  _viewContentFired = true;

  if (window.fbq) {
    window.fbq("track", "ViewContent", {
      content_name: "Kit Apostilas Nail Designer",
      content_category: "Nail Designer",
      currency: "BRL",
    });
  }
  console.log(
    "%c[Rainha Tracking] ✅ ViewContent disparado",
    "color:#ff2e88;font-weight:bold"
  );
}

/**
 * Fire InitiateCheckout, append UTMs and open the checkout URL.
 * @param base  - Cakto payment URL
 * @param value - price in BRL
 */
export function goToCheckout(base: string, value: number): void {
  if (window.fbq) {
    window.fbq("track", "InitiateCheckout", {
      value,
      currency: "BRL",
      num_items: 1,
    });
  }

  console.log(
    `%c[Rainha Tracking] ✅ InitiateCheckout disparado — R$${value} BRL`,
    "color:#ff2e88;font-weight:bold"
  );

  const url = buildCheckoutUrl(base);
  window.open(url, "_blank", "noopener,noreferrer");
}

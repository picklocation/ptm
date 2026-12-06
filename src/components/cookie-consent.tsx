"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CONSENT_KEY,
  OPEN_SETTINGS_EVENT,
  cookieDomains,
  makeChoice,
  parseConsent,
  type ConsentChoice,
} from "@/lib/consent";

type Gtag = (...args: unknown[]) => void;
type W = Window & { dataLayer?: unknown[]; gtag?: Gtag };

function readSaved(): ConsentChoice | null {
  try {
    return parseConsent(localStorage.getItem(CONSENT_KEY));
  } catch {
    return null; // storage blocked: behave as if nothing was saved
  }
}

function save(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
  } catch {
    /* the choice still applies to this visit */
  }
}

// Tell Google Consent Mode. The container is already loaded with the regional
// defaults; this is the only place a visitor's choice is sent.
function sendConsent(analytics: boolean) {
  const w = window as W;
  const gtag: Gtag =
    w.gtag ||
    function () {
      (w.dataLayer = w.dataLayer || []).push(arguments);
    };
  gtag("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

// When analytics is refused, remove Google Analytics cookies already set
// (_ga and _ga_<ID>) so a withdrawn choice leaves nothing behind.
function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => /^_ga(_|$)/.test(n));
  for (const name of names)
    for (const domain of [null, ...cookieDomains(location.hostname)])
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${
        domain ? `; domain=${domain}` : ""
      }`;
}

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      className="cookie-settings-link"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}

export function CookieConsent() {
  const path = usePathname() || "";
  const [saved, setSaved] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setSaved(readSaved());
    setReady(true);
  }, []);

  const openSettings = useCallback(() => {
    setAnalytics(readSaved()?.analytics ?? false);
    setSettings(true);
  }, []);
  useEffect(() => {
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, [openSettings]);

  // The dialog exists only while it is open, so its heading is not part of
  // every page's HTML. It closes through the native close() so focus returns
  // to the control that opened it.
  useEffect(() => {
    const d = dialog.current;
    if (settings && d && !d.open) d.showModal();
  }, [settings]);
  const closeSettings = () => {
    if (dialog.current?.open) dialog.current.close();
    else setSettings(false);
  };

  // The staff area never loads analytics, so it never asks.
  if (/^\/admin(portal)?(\/|$)/.test(path)) return null;

  const decide = (value: boolean) => {
    const choice = makeChoice(value);
    save(choice);
    sendConsent(value);
    if (!value) clearAnalyticsCookies();
    setSaved(choice);
    closeSettings();
  };

  const showBanner = ready && !saved && !settings;
  return (
    <>
      {showBanner && (
        <section
          className="cookie-banner"
          role="region"
          aria-labelledby="cookie-title"
        >
          <div className="cookie-copy">
            <h2 id="cookie-title">Your privacy matters</h2>
            <p>
              We use necessary cookies to keep this website working and optional
              analytics cookies to understand visits and improve PickTheMap. You
              can accept or reject analytics, or customize your choices. Read
              our <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
          <div className="cookie-actions">
            <button
              type="button"
              className="cookie-btn cookie-accept"
              onClick={() => decide(true)}
            >
              Accept all
            </button>
            <button
              type="button"
              className="cookie-btn cookie-reject"
              onClick={() => decide(false)}
            >
              Reject all
            </button>
            <button
              type="button"
              className="cookie-btn cookie-custom"
              onClick={openSettings}
            >
              Customize
            </button>
          </div>
        </section>
      )}
      {settings && (
        <dialog
          ref={dialog}
          className="cookie-dialog"
          aria-labelledby="cookie-settings-title"
          onClose={() => setSettings(false)}
        >
          <form
            method="dialog"
            onSubmit={(e) => {
              e.preventDefault();
              decide(analytics);
            }}
          >
            <h2 id="cookie-settings-title">Cookie settings</h2>
            <p>
              Choose which cookies PickTheMap may use. You can change this at
              any time from “Cookie settings” in the footer.
            </p>
            <div className="cookie-row">
              <div>
                <strong>Necessary cookies</strong>
                <span>
                  Keep the website working, for example staff sign-in. Always
                  on.
                </span>
              </div>
              <input
                type="checkbox"
                checked
                disabled
                aria-label="Necessary cookies, always on"
              />
            </div>
            <label className="cookie-row" htmlFor="cookie-analytics">
              <div>
                <strong>Analytics cookies</strong>
                <span>
                  Google Analytics counts visits and pages so we can improve the
                  website. No name, phone or email is sent.
                </span>
              </div>
              <input
                id="cookie-analytics"
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
            </label>
            <p className="cookie-note">
              See the <Link href="/privacy">Privacy Policy</Link> for details.
            </p>
            <div className="cookie-actions">
              <button type="submit" className="cookie-btn cookie-accept">
                Save preferences
              </button>
              <button
                type="button"
                className="cookie-btn cookie-reject"
                onClick={closeSettings}
              >
                Cancel
              </button>
            </div>
          </form>
        </dialog>
      )}
    </>
  );
}

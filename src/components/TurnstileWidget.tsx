import { useEffect, useRef } from "react";

// Cloudflare Turnstile: a free, invisible bot check. The same widget and site
// key as a1flows.com is used; the flow behind the contact webhook verifies the
// token with Cloudflare. `window` is only touched inside effects, because this
// site is prerendered on the server at build time.

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

let turnstileScript: Promise<void> | null = null;

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  turnstileScript ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      turnstileScript = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(el);
  });
  return turnstileScript;
}

type Props = {
  siteKey: string;
  onToken: (token: string | null) => void;
  onFail: () => void;
};

const TurnstileWidget = ({ siteKey, onToken, onFail }: Props) => {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let widgetId: string | undefined;
    let cancelled = false;
    loadTurnstile()
      .then(() => {
        if (cancelled || !box.current || !window.turnstile) return;
        widgetId = window.turnstile.render(box.current, {
          sitekey: siteKey,
          theme: "auto",
          // Stays out of the way unless Cloudflare needs the visitor to act.
          appearance: "interaction-only",
          callback: (token: string) => onToken(token),
          "expired-callback": () => onToken(null),
          "error-callback": () => {
            onToken(null);
            onFail();
          },
        });
      })
      .catch(() => onFail());
    return () => {
      cancelled = true;
      onToken(null);
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey, onToken, onFail]);

  return <div ref={box} />;
};

export default TurnstileWidget;

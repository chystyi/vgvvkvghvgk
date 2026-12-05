"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { analyticsConfig, trackingConfigured } from "@/lib/analytics";
import { useConsent } from "@/lib/hooks";
import { captureAttribution } from "@/lib/attribution";

/**
 * Loads Google tag (GA4 + Google Ads) and Meta Pixel only after consent.
 * Page views are sent manually on every client-side navigation.
 */
export function Analytics() {
  const pathname = usePathname();
  const consent = useConsent();
  const [ready, setReady] = useState({ google: false, meta: false });
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();
  }, []);

  const active = trackingConfigured && consent === "granted";
  const { gaId, adsId, pixelId } = analyticsConfig;
  const googleId = gaId ?? adsId;

  // Page views (also the first one), once the libraries are ready.
  useEffect(() => {
    if (!active) return;
    const allReady = (!googleId || ready.google) && (!pixelId || ready.meta);
    if (!allReady || lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.gtag?.("event", "page_view", { page_path: pathname, page_location: window.location.href });
    window.fbq?.("track", "PageView");
  }, [active, pathname, ready, googleId, pixelId]);

  if (!active) return null;

  return (
    <>
      {googleId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleId}`} strategy="afterInteractive" />
          <Script
            id="gtag-init"
            strategy="afterInteractive"
            onReady={() => setReady((r) => ({ ...r, google: true }))}
          >{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
gtag('js', new Date());
${gaId ? `gtag('config', ${JSON.stringify(gaId)}, { send_page_view: false });` : ""}
${adsId ? `gtag('config', ${JSON.stringify(adsId)});` : ""}
`}</Script>
        </>
      )}
      {pixelId && (
        <Script id="meta-pixel" strategy="afterInteractive" onReady={() => setReady((r) => ({ ...r, meta: true }))}>{`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(pixelId)});
`}</Script>
      )}
    </>
  );
}

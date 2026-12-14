'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState } from 'react';
import { site, trackers } from '@/data/site';

// Bandeau cookies conforme à la recommandation de la CNIL (n° 2020-092, version consolidée 2026) :
// - aucun traceur non essentiel avant un acte positif clair ;
// - « Tout refuser » au même niveau et sous la même forme que « Tout accepter » ;
// - choix finalité par finalité (mesure d'audience / publicité) via « Personnaliser » ;
// - choix (refus comme acceptation) conservé 6 mois, puis redemandé ;
// - choix modifiable à tout moment (lien « Gérer mes cookies » dans le pied de page).
// Google Consent Mode v2 : chaque finalité est transmise séparément.

type Choice = { analytics: boolean; ads: boolean; at: number };
const KEY = 'consent-v2';
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;

declare global {
  interface Window { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void }
}

function read(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Choice;
    if (typeof c.at !== 'number' || Date.now() - c.at > SIX_MONTHS) return null;
    return c;
  } catch {
    return null;
  }
}

export function openConsent() {
  window.dispatchEvent(new Event('open-consent'));
}

const g = (on: boolean) => (on ? 'granted' : 'denied');

export default function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);
  const hasGa = Boolean(site.gaId);
  const hasAds = Boolean(site.adsId);
  const tagId = site.gaId || site.adsId;

  useEffect(() => {
    const c = read();
    setChoice(c);
    setOpen(c === null);
    if (c) { setAnalytics(c.analytics); setAds(c.ads); }
    const reopen = () => { setCustom(true); setOpen(true); };
    window.addEventListener('open-consent', reopen);
    return () => window.removeEventListener('open-consent', reopen);
  }, []);

  function save(a: boolean, d: boolean) {
    const c: Choice = { analytics: a, ads: d, at: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* stockage indisponible */ }
    setChoice(c);
    setOpen(false);
    setCustom(false);
    window.gtag?.('consent', 'update', {
      analytics_storage: g(a), ad_storage: g(d), ad_user_data: g(d), ad_personalization: g(d),
    });
  }

  const anyGranted = choice && (choice.analytics || choice.ads);

  return (
    <>
      {tagId && anyGranted && (
        <>
          <Script id="consent-default" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              analytics_storage: '${g(choice?.analytics ?? false)}',
              ad_storage: '${g(choice?.ads ?? false)}', ad_user_data: '${g(choice?.ads ?? false)}', ad_personalization: '${g(choice?.ads ?? false)}'
            });
            gtag('js', new Date());
            ${hasGa && choice?.analytics ? `gtag('config', '${site.gaId}');` : ''}
            ${hasAds && choice?.ads ? `gtag('config', '${site.adsId}');` : ''}
          `}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} strategy="afterInteractive" />
        </>
      )}

      {open && tagId && (
        <div className="cookie" role="region" aria-label="Gestion des cookies">
          <p>
            Avec votre accord, nous utilisons des traceurs pour les finalités suivantes : {trackers.join(', ')}. Vous
            pouvez refuser sans conséquence sur votre navigation et changer d'avis à tout moment via « Gérer mes
            cookies » en bas de page. <Link href="/confidentialite/">En savoir plus</Link>
          </p>

          {custom && (
            <div className="cookie-purposes">
              {hasGa && (
                <label>
                  <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
                  <span><b>Mesure d'audience</b> — statistiques de fréquentation (Google Analytics).</span>
                </label>
              )}
              {hasAds && (
                <label>
                  <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} />
                  <span><b>Publicité</b> — mesure de l'efficacité de nos annonces Google Ads.</span>
                </label>
              )}
            </div>
          )}

          <div className="cookie-actions">
            <button type="button" onClick={() => save(false, false)}>Tout refuser</button>
            {custom ? (
              <button type="button" onClick={() => save(hasGa && analytics, hasAds && ads)}>Enregistrer mes choix</button>
            ) : (
              <button type="button" onClick={() => setCustom(true)}>Personnaliser</button>
            )}
            <button type="button" onClick={() => save(hasGa, hasAds)}>Tout accepter</button>
          </div>
        </div>
      )}
    </>
  );
}

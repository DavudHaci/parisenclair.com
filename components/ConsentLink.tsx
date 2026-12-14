'use client';

import { openConsent } from './CookieConsent';

export default function ConsentLink() {
  return (
    <button type="button" className="cookie-link" onClick={openConsent}>
      Gérer mes cookies
    </button>
  );
}

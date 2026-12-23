import type { Metadata } from 'next';
// Polices auto-hébergées (paquets @fontsource) : aucune requête vers les serveurs de Google.
// Layout principal de l'application Paris en Clair.
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/roboto/700.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PublisherInfo from '@/components/PublisherInfo';
import CookieConsent from '@/components/CookieConsent';
import WarningBanner from '@/components/WarningBanner';
import { site } from '@/data/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain.replace(/[\[\]]/g, '')}`),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description:
    'Comparatif éditorial et non rémunéré des opérateurs de paris sportifs agréés par l’ANJ en France. Réservé aux 18 ans et plus.',
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main>{children}</main>
        <PublisherInfo />
        <Footer />
        <WarningBanner />
        <CookieConsent />
      </body>
    </html>
  );
}

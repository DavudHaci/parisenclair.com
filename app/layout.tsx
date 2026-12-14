import type { Metadata } from 'next';
import { Inter, Roboto, Space_Grotesk } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PublisherInfo from '@/components/PublisherInfo';
import CookieConsent from '@/components/CookieConsent';
import WarningBanner from '@/components/WarningBanner';
import { site } from '@/data/site';
import './globals.css';

const body = Inter({ subsets: ['latin'], variable: '--font-body' });
const roboto = Roboto({ subsets: ['latin'], weight: ['700'], variable: '--font-warning' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain.replace(/[\[\]]/g, '')}`),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description:
    'Comparatif éditorial des opérateurs de paris sportifs agréés par l’ANJ en France. 18+. Jouer comporte des risques.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${body.variable} ${display.variable} ${roboto.variable}`}>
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

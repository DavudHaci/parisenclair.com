import raw from './brands.json';

export type Brand = {
  slug: string;
  name: string;
  domain: string;
  company: string;
  anjNumber: string; // numéro d'agrément paris sportifs en vigueur
  anjDecision: string; // décision de l'ANJ qui l'a délivré ou renouvelé
  licences: string[];
  desc: string;
  highlights: string[];
  offer: string;
  offerTerms: string;
  rating: number | null; // ex. 9.5 — null = note masquée
  affiliateUrl: string; // lien vers le site de l'opérateur (UTM) ; lien d'affiliation officiel si un accord est signé
  opinion: string; // avis de la rédaction
  review: string[]; // présentation éditoriale fondée sur des faits vérifiables
  facts: { asOf: string; rows: [string, string, string][] }; // [libellé, valeur, source]
  logo: string; // ex. "/logos/betclic.svg" — vide = nom de la marque en texte
};

export const brands = raw as Brand[];

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

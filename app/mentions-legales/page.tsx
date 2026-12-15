import type { Metadata } from 'next';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales de Paris en Clair : éditeur, directrice de la publication, hébergeur et contact.',
  alternates: { canonical: '/mentions-legales/' },
};

export default function Page() {
  const p = site.publisher;
  return (
    <section className="container section prose">
      <h1>Mentions légales</h1>
      <h2>Éditeur</h2>
      {p.type === 'company' ? (
        <p>
          {site.name} ({site.domain}) est édité par {p.company}, {p.legalForm} au capital de {p.capital}, dont le
          siège social est situé {p.address}, immatriculée au {p.rcs} (SIRET {p.siret}), TVA {p.vat}.
        </p>
      ) : (
        <p>
          {site.name} ({site.domain}) est édité par {p.company}, personne physique, domiciliée {p.address}.
        </p>
      )}
      <p>Directeur de la publication : {p.director}. Contact : {p.email} · {p.phone}.</p>
      <h2>Hébergeur</h2>
      <p>{site.host.name}, {site.host.address}, {site.host.phone}.</p>
      <h2>Activité</h2>
      <p>
        Le site est un comparatif éditorial. Il ne propose aucun jeu d'argent et ne gère aucun compte joueur. Il
        présente exclusivement des opérateurs agréés par l'Autorité nationale des jeux (ANJ). Interdit aux mineurs.
      </p>
      <h2>Propriété intellectuelle</h2>
      <p>Les marques citées appartiennent à leurs propriétaires respectifs.</p>
    </section>
  );
}

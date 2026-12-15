import type { Metadata } from 'next';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Conditions générales d\'utilisation',
  description: 'Conditions générales d\'utilisation du comparatif Paris en Clair : objet du site, liens vers les opérateurs agréés ANJ, responsabilité.',
  alternates: { canonical: '/conditions-generales/' },
};

export default function Page() {
  return (
    <section className="container section prose">
      <h1>Conditions générales d'utilisation</h1>
      <h2>Objet</h2>
      <p>
        {site.name} est un service d'information gratuit qui compare des opérateurs de paris en ligne agréés par
        l'Autorité nationale des jeux (ANJ). Le site ne propose aucun jeu d'argent, ne reçoit aucune mise et ne gère
        aucun compte joueur.
      </p>
      <h2>Public</h2>
      <p>
        Le site s'adresse exclusivement aux personnes majeures résidant en France. Les jeux d'argent sont interdits
        aux mineurs. Les personnes inscrites sur le fichier des interdits de jeux ne peuvent pas ouvrir de compte
        chez un opérateur agréé.
      </p>
      <h2>Liens vers les opérateurs</h2>
      <p>
        Les liens « Voir le site » renvoient vers le site officiel de l'opérateur. L'inscription, les offres et les paris sont régis par
        les conditions de chaque opérateur, seules applicables. Les offres affichées sont données à titre
        informatif et peuvent évoluer : vérifiez-les sur le site de l'opérateur.
      </p>
      <h2>Responsabilité</h2>
      <p>
        Nous vérifions régulièrement les informations publiées, sans pouvoir garantir l'absence d'erreur. Signalez
        toute inexactitude à {site.publisher.email}.
      </p>
      <h2>Droit applicable</h2>
      <p>Les présentes conditions sont soumises au droit français.</p>
    </section>
  );
}

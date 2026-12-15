import type { Metadata } from 'next';
import { brands } from '@/data/brands';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Fonctionnement du comparatif',
  description: 'Comment fonctionne le comparatif Paris en Clair : sélection des opérateurs agréés ANJ, ordre alphabétique, absence de rémunération, mises à jour.',
  alternates: { canonical: '/methodologie/' },
};

// Rubrique exigée des comparateurs en ligne (art. L111-7 et D111-7 du Code de la consommation),
// accessible depuis toutes les pages via le footer.
export default function Page() {
  return (
    <section className="container section prose">
      <h1>Fonctionnement du comparatif</h1>

      <h2>Opérateurs référencés</h2>
      <p>
        Seuls les opérateurs inscrits sur la liste officielle des opérateurs agréés de l'ANJ (anj.fr) peuvent être
        présentés. Le comparatif n'est pas exhaustif : il présente {brands.length} opérateurs sur les{' '}
        {site.totalLicensed} agréés par l'ANJ à la date du {site.lastReview}.
      </p>

      <h2>Critères d'analyse</h2>
      <p>
        Agrément ANJ (condition éliminatoire), étendue de l'offre de paris, application mobile, outils de jeu
        responsable, paris en direct et service client. Ces critères servent à rédiger la présentation de chaque
        opérateur ; ils ne produisent pas de classement.
      </p>

      <h2>Rémunération et ordre d'affichage</h2>
      <p>
        Le référencement n'est pas rémunéré : à ce jour, {site.name} ne perçoit aucune commission ni aucun
        paiement des opérateurs présentés. Les opérateurs sont affichés par ordre alphabétique. Si un accord
        d'affiliation est conclu à l'avenir, cette page et chaque offre concernée l'indiqueront.
      </p>

      <h2>Mise à jour</h2>
      <p>
        La liste des opérateurs agréés et les offres affichées sont vérifiées selon une périodicité{' '}
        {site.reviewFrequency}, par comparaison avec la liste publiée par l'ANJ et les sites des opérateurs. Dernière
        vérification : {site.lastReview}.
      </p>
    </section>
  );
}

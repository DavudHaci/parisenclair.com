import type { Metadata } from 'next';
import { brands } from '@/data/brands';
import { site } from '@/data/site';

export const metadata: Metadata = { title: 'Fonctionnement du comparatif' };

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

      <h2>Critères de classement</h2>
      <p>
        Agrément ANJ (condition éliminatoire), étendue de l'offre de paris, qualité de l'application mobile, outils de
        jeu responsable, paris en direct et service client.
      </p>

      <h2>Rémunération et influence sur le classement</h2>
      <p>
        Le référencement est rémunéré : {site.name} perçoit des commissions d'affiliation de la part des opérateurs
        présentés ({brands.map((b) => b.name).join(', ')}). Cette rémunération influence l'ordre d'affichage. C'est
        pourquoi chaque offre porte la mention « Annonce ». Elle n'a aucune influence sur l'inclusion d'un opérateur
        non agréé, qui reste exclue.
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

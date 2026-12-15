import type { Metadata } from 'next';
import { site, trackers } from '@/data/site';

export const metadata: Metadata = {
  title: 'Confidentialité et cookies',
  description: 'Politique de confidentialité et de cookies de Paris en Clair : données traitées, durées de conservation, droits RGPD, hébergement.',
  alternates: { canonical: '/confidentialite/' },
};

// Information des personnes (art. 13 RGPD) et cookies (art. 82 loi Informatique et Libertés,
// recommandation CNIL n° 2020-092, version consolidée 2026).
export default function Page() {
  const p = site.publisher;
  return (
    <section className="container section prose">
      <h1>Confidentialité et cookies</h1>

      <h2>Responsable du traitement</h2>
      <p>
        {p.company}, {p.address}. Contact pour toute question relative à vos données : {p.email}.
      </p>

      <h2>Traitements réalisés</h2>
      <ul>
        <li>
          <strong>Hébergement et sécurité du site.</strong> Lors de chaque visite, l'hébergeur {site.host.name}{' '}
          enregistre des données techniques (adresse IP, date et heure, page demandée, navigateur) dans des journaux
          de connexion. Finalité : fournir le site et assurer sa sécurité. Base légale : intérêt légitime (art. 6.1.f
          RGPD). Durée : celle fixée par l'hébergeur pour ses journaux techniques.
        </li>
        {site.gaId && (
          <li>
            <strong>Mesure d'audience.</strong> Google Analytics 4 (Google Ireland Ltd), uniquement si vous l'acceptez.
            Base légale : consentement (art. 6.1.a RGPD et art. 82 loi Informatique et Libertés).
          </li>
        )}
        {site.adsId && (
          <li>
            <strong>Mesure des campagnes publicitaires.</strong> Google Ads (Google Ireland Ltd), uniquement si vous
            l'acceptez. Base légale : consentement.
          </li>
        )}
        <li>
          <strong>Messages envoyés à l'éditeur.</strong> Si vous nous écrivez, votre adresse e-mail et votre message
          sont utilisés uniquement pour vous répondre. Base légale : intérêt légitime. Durée : le temps de traiter
          votre demande, puis au maximum 3 ans après le dernier échange.
        </li>
      </ul>
      <p>
        Le site ne propose pas de compte utilisateur, ne collecte aucune donnée de paiement et ne prend aucune
        décision automatisée vous concernant. Vos données ne sont ni vendues ni louées.
      </p>

      <h2>Transferts hors de l'Union européenne</h2>
      <p>
        {site.host.name} est établie aux États-Unis. Les transferts vers cette société reposent sur la décision
        d'adéquation de la Commission européenne du 10 juillet 2023 relative au cadre de protection des données
        UE–États-Unis (Data Privacy Framework), auquel {site.host.name} est certifiée.
        {trackers.length > 0 &&
          ' Les données traitées par Google pour les outils ci-dessus peuvent également être transférées aux États-Unis dans le même cadre.'}
      </p>

      <h2>Cookies et traceurs</h2>
      {trackers.length > 0 ? (
        <>
          <p>
            Aucun traceur soumis à consentement n'est déposé avant votre choix. Vous pouvez accepter ou refuser
            chaque finalité séparément. Votre choix, refus comme acceptation, est conservé six mois dans votre
            navigateur, puis vous est redemandé. Vous pouvez le modifier à tout moment via le lien « Gérer mes
            cookies » en bas de chaque page.
          </p>
          <ul>
            {site.gaId && (
              <li>
                Mesure d'audience — Google Analytics 4 : cookies _ga et _ga_*, durée maximale de 13 mois.
              </li>
            )}
            {site.adsId && <li>Publicité — Google Ads : mesure des conversions publicitaires.</li>}
            <li>
              Votre choix de consentement : stockage local du navigateur (clé « consent-v2 »), strictement nécessaire,
              sans consentement.
            </li>
          </ul>
        </>
      ) : (
        <p>Ce site ne dépose aucun cookie de mesure d'audience ni de publicité.</p>
      )}

      <h2>Liens vers les opérateurs</h2>
      <p>
        Lorsque vous cliquez sur un lien vers un opérateur, l'adresse du lien contient des paramètres de suivi de
        campagne (UTM) qui indiquent à l'opérateur que vous venez de ce site. Sur le site de l'opérateur, c'est sa propre politique de
        confidentialité qui s'applique.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez des droits d'accès, de rectification, d'effacement, de limitation, d'opposition et de
        portabilité, ainsi que du droit de définir des directives sur le sort de vos données après votre décès.
        Lorsque le traitement repose sur votre consentement, vous pouvez le retirer à tout moment. Pour exercer ces
        droits : {p.email}. Vous pouvez aussi introduire une réclamation auprès de la CNIL (www.cnil.fr).
      </p>
    </section>
  );
}

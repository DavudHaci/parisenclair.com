import Link from 'next/link';
import BrandRow from '@/components/BrandRow';
import Responsible from '@/components/Responsible';
import { brands } from '@/data/brands';

const criteria = [
  ['Agrément ANJ', 'Condition éliminatoire : sans agrément, pas de place dans le comparatif.'],
  ['Offre de paris', 'Nombre de compétitions et de types de paris proposés.'],
  ['Application mobile', 'Stabilité, lisibilité, rapidité de prise de pari.'],
  ['Jeu responsable', "Accès aux limites, à l'auto-exclusion et à l'historique."],
  ['Paris en direct', 'Couverture live, statistiques et suivi des rencontres.'],
  ['Service client', 'Canaux disponibles, délais de réponse, accès au médiateur.'],
];

const faq = [
  ['Les paris sportifs en ligne sont-ils légaux en France ?', "Oui, uniquement chez un opérateur agréé par l'ANJ. Les casinos en ligne restent interdits."],
  ["Comment vérifier qu'un site est agréé ?", "Consultez la liste des opérateurs agréés publiée sur anj.fr : elle indique, pour chaque opérateur, les adresses de ses sites de jeu, toutes en .fr. Paris en Clair n'est pas un opérateur de jeux et ne prend aucun pari."],
  ['Ce site prend-il des paris ?', "Non. Nous sommes un comparatif éditorial : l'inscription et les paris se font sur le site de l'opérateur."],
  ['Ce site est-il rémunéré par les opérateurs ?', "Non. À ce jour, aucun opérateur ne rémunère ce site, et les opérateurs sont présentés par ordre alphabétique."],
  ["Où trouver de l'aide en cas de jeu excessif ?", 'Joueurs Info Service : 09 74 75 13 13, appel non surtaxé, ou joueurs-info-service.fr.'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Comparatif éditorial · France</p>
          <h1>Sites de paris sportifs agréés ANJ, comparés</h1>
          <p className="lead">
            Nous comparons uniquement des opérateurs titulaires d'un agrément de l'Autorité nationale des jeux. Aucun
            pari n'est proposé sur ce site et aucun compte joueur n'y est géré.
          </p>
          <div className="stats">
            <div className="stat"><b>{brands.length}</b><span className="small">opérateurs comparés</span></div>
            <div className="stat"><b>100 %</b><span className="small">agréés ANJ, domaines .fr</span></div>
            <div className="stat"><b>18+</b><span className="small">interdit aux mineurs</span></div>
          </div>
        </div>
      </section>

      <section id="selection" className="container section" aria-labelledby="sel-titre">
        <h2 id="sel-titre" style={{ fontSize: 34 }}>Notre sélection d'opérateurs agréés</h2>
        <p className="small" style={{ maxWidth: 820, fontSize: 15 }}>
          Comparatif non rémunéré : aucun opérateur ne paie pour figurer ici. Les opérateurs sont présentés par ordre
          alphabétique.{' '}
          <Link href="/methodologie/">Fonctionnement du comparatif</Link>
        </p>
        <div className="brand-list">
          {brands.map((b) => (
            <BrandRow key={b.slug} brand={b} />
          ))}
        </div>
      </section>

      <section id="guide" className="light">
        <div className="container section" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div>
            <h2 style={{ fontSize: 34, marginBottom: 20 }}>Disciplines phares</h2>
            <div className="pills">
              {['Football', 'Tennis', 'Rugby', 'Basketball', 'Cyclisme', 'Handball'].map((s) => (
                <span className="pill" key={s}>{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: 34, marginBottom: 20 }}>Notre grille d'analyse</h2>
            <div className="grid">
              {criteria.map(([t, d]) => (
                <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
          </div>

          <div className="two-col">
            <div>
              <h2 style={{ fontSize: 34, marginBottom: 20 }}>4 réflexes avant de s'inscrire</h2>
              <ol className="muted" style={{ paddingLeft: 22, fontSize: 16, lineHeight: 1.8 }}>
                <li><strong>Vérifier l'agrément</strong> dans la liste officielle de l'ANJ.</li>
                <li><strong>Comparer les offres</strong> et lire leurs conditions complètes.</li>
                <li><strong>Tester l'application</strong> avant de déposer.</li>
                <li><strong>Fixer ses limites</strong> de dépôt et de mise dès l'ouverture.</li>
              </ol>
            </div>
            <div>
              <h2 style={{ fontSize: 34, marginBottom: 20 }}>Les formules de paris</h2>
              <dl className="muted" style={{ margin: 0, fontSize: 16 }}>
                <dt><strong>Pari simple</strong></dt><dd style={{ margin: '0 0 10px' }}>Un seul résultat à pronostiquer.</dd>
                <dt><strong>Pari combiné</strong></dt><dd style={{ margin: '0 0 10px' }}>Plusieurs sélections, toutes doivent être gagnantes.</dd>
                <dt><strong>Pari en direct</strong></dt><dd style={{ margin: '0 0 10px' }}>Pris pendant la rencontre, cotes mises à jour en continu.</dd>
                <dt><strong>Handicap</strong></dt><dd style={{ margin: 0 }}>Un avantage fictif est attribué à l'une des équipes.</dd>
              </dl>
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: 34, marginBottom: 8 }}>Comprendre une cote</h2>
            <p className="muted" style={{ marginTop: 0 }}>Probabilité implicite = 1 ÷ cote. Plus la cote est haute, moins l'issue est jugée probable. Les cotes intègrent la marge de l'opérateur : sur la durée, le parieur perd en moyenne.</p>
            <div className="grid odds">
              <div className="card"><b>1,50</b><p>≈ 66,7 % · si le pari est gagnant, 10 € misés rapportent 15 €</p></div>
              <div className="card"><b>2,00</b><p>50 % · si le pari est gagnant, 10 € misés rapportent 20 €</p></div>
              <div className="card"><b>4,00</b><p>25 % · si le pari est gagnant, 10 € misés rapportent 40 €</p></div>
            </div>
          </div>
        </div>
      </section>

      <Responsible />

      <section className="container faq" style={{ paddingBottom: 56 }} aria-labelledby="faq-titre">
        <h2 id="faq-titre" style={{ fontSize: 34, marginBottom: 20 }}>Vos questions</h2>
        {faq.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>
    </>
  );
}

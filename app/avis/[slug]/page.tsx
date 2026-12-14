import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BrandLogo from '@/components/BrandLogo';
import Responsible from '@/components/Responsible';
import { brands, getBrand } from '@/data/brands';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = getBrand(slug);
  return b ? { title: `Avis ${b.name}`, description: `${b.name} (${b.domain}), opérateur agréé ANJ. ${b.desc}` } : {};
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const b = getBrand(slug);
  if (!b) notFound();

  return (
    <>
      <section className="hero">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
          <div style={{ width: 220 }}><BrandLogo brand={b} /></div>
          <div style={{ flex: '1 1 420px' }}>
            <p className="eyebrow">Avis · opérateur agréé ANJ</p>
            <h1>{b.name}</h1>
            <p className="lead">{b.desc}</p>
          </div>
        </div>
      </section>

      <section className="container section prose">
        <h2>Notre avis</h2>
        <p>{b.opinion}</p>

        <h2>Présentation</h2>
        {b.review.map((para, i) => (
          <p key={i}>{para}</p>
        ))}

        {b.facts.rows.length > 0 && (
          <>
        <h2>Fiche pratique</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="facts">
            <tbody>
              {b.facts.rows.map(([label, value, src]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>
                    {value} · <a href={src} target="_blank" rel="noopener">source</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          Relevé : {b.facts.asOf}, à partir des informations publiées par l'opérateur. Moyens de paiement et délais de
          retrait : consultez la rubrique d'aide de l'opérateur, seule à jour.
        </p>
          </>
        )}

        <h2>Fiche opérateur</h2>
        <ul>
          <li>Site : {b.domain}</li>
          <li>Société : {b.company}</li>
          <li>N° d'agrément ANJ (paris sportifs) : {b.anjNumber} — {b.anjDecision}</li>
          <li>Agrément ANJ : {b.licences.join(', ')}</li>
        </ul>

        <h2>En bref</h2>
        <ul>{b.highlights.map((h) => <li key={h}>{h}</li>)}</ul>

        <h2>Offre de bienvenue</h2>
        <p><strong>{b.offer}</strong> — {b.offerTerms}</p>

        <p style={{ marginTop: 28 }}>
          <a className="btn" href={b.affiliateUrl} target="_blank" rel="sponsored nofollow noopener">
            Voir le site {b.name}
          </a>
        </p>
        <p className="small">18+ · Lien commercial : nous pouvons percevoir une commission.</p>
      </section>

      <Responsible />
    </>
  );
}

import Link from 'next/link';
import type { Brand } from '@/data/brands';
import BrandLogo from './BrandLogo';

export default function BrandRow({ brand, rank }: { brand: Brand; rank: number }) {
  return (
    <article className={`brand-row${rank === 1 ? ' top' : ''}`}>
      <span className="rank" aria-label={`Rang ${rank}`}>{rank}</span>
      <BrandLogo brand={brand} />
      <div className="brand-info">
        <span className="ad-label">Annonce</span>
        <h3>{brand.name}</h3>
        <p>{brand.desc}</p>
        <div className="chips">
          <span className="chip">Agréé ANJ n° {brand.anjNumber} · {brand.domain}</span>
          <span className="chip">{brand.company}</span>
          {brand.licences.map((l) => (
            <span className="chip" key={l}>{l}</span>
          ))}
        </div>
      </div>
      <div className="offer">
        <b>{brand.offer}</b>
        <span className="small">{brand.offerTerms}</span>
        {brand.rating !== null && (
          <div className="rating">Notre note : <b>{brand.rating.toFixed(1).replace('.', ',')}</b>/10</div>
        )}
      </div>
      <div className="cta">
        <a className="btn" href={brand.affiliateUrl} target="_blank" rel="sponsored nofollow noopener">
          Voir le site
        </a>
        <Link className="btn-ghost" href={`/avis/${brand.slug}/`}>Lire l'avis</Link>
        <span className="small">18+ · Conditions sur le site de l'opérateur</span>
      </div>
    </article>
  );
}

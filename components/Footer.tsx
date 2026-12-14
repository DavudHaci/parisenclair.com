import Link from 'next/link';
import { site, trackers, WARNING } from '@/data/site';
import ConsentLink from './ConsentLink';
import { brands } from '@/data/brands';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <nav aria-label="Informations légales">
          <Link href="/mentions-legales/">Mentions légales</Link>
          <Link href="/conditions-generales/">Conditions générales d'utilisation</Link>
          <Link href="/confidentialite/">Confidentialité et cookies</Link>
          <Link href="/methodologie/">Fonctionnement du comparatif</Link>
          {trackers.length > 0 && <ConsentLink />}
          <a href="https://anj.fr" target="_blank" rel="noopener">ANJ</a>
          <a href="https://www.joueurs-info-service.fr" target="_blank" rel="noopener">Joueurs Info Service</a>
        </nav>
        <p style={{ fontWeight: 600, margin: '0 0 10px' }}>{WARNING}</p>
        <p className="small" style={{ margin: '0 0 10px' }}>
          Ce site renvoie exclusivement vers des opérateurs titulaires d'un agrément de l'Autorité nationale des jeux
          (ANJ) pour la France :{' '}
          {brands.map((b, i) => (
            <span key={b.slug}>
              {i > 0 && ' · '}
              {b.name} ({b.company}, agrément n° {b.anjNumber})
            </span>
          ))}
          . Aucun de ces opérateurs n'est détenu ni contrôlé par l'éditeur.
        </p>
        <p className="small" style={{ margin: 0 }}>
          Les jeux d'argent sont interdits aux mineurs. {site.name} est un comparatif éditorial édité par{' '}
          {site.publisher.company}, {site.publisher.address} ; il ne propose aucun jeu d'argent. Les marques citées
          appartiennent à leurs propriétaires respectifs. © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}

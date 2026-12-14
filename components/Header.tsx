import Link from 'next/link';
import SiteLogo from './SiteLogo';

export default function Header() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link href="/" className="logo" aria-label="Paris en Clair, accueil">
            <SiteLogo />
          </Link>
          <nav className="nav" aria-label="Navigation principale">
            <Link href="/#selection">Comparatif</Link>
            <Link href="/#guide">Guide des paris</Link>
            <Link href="/#responsable" className="accent">Jeu responsable</Link>
            <Link href="/#editeur">À propos</Link>
            <Link href="/#editeur">Contact</Link>
          </nav>
          <span className="age" aria-label="Réservé aux plus de 18 ans">18+</span>
        </div>
      </header>
    </>
  );
}

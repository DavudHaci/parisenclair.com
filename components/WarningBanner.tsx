import { WARNING_LINE1, WARNING_LINE2 } from '@/data/site';

// Bandeau fixe, visible en permanence, conforme à l'annexe de l'arrêté du 11 juillet 2023
// (formats fixes) : fond jaune C0 M10 J100 N0, capitales noires, Roboto gras, deux lignes,
// logo du Gouvernement à droite dans un rectangle blanc, cliquable vers joueurs-info-service.fr.
export default function WarningBanner() {
  return (
    <a
      className="legal-warning"
      href="https://www.joueurs-info-service.fr"
      target="_blank"
      rel="noopener"
      aria-label="Message de mise en garde : les jeux d'argent et de hasard peuvent être dangereux. Joueurs Info Service."
    >
      <span className="legal-warning-text">
        <span className="l1">{WARNING_LINE1}</span>
        <span className="l2">{WARNING_LINE2}</span>
      </span>
      <span className="legal-warning-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gouvernement.png" alt="Gouvernement" />
      </span>
    </a>
  );
}

// ─────────────────────────────────────────────────────────────
// Informations de l'éditeur et du site.
// Elles s'affichent automatiquement sur TOUTES les pages
// (bloc « Éditeur du site », footer et mentions légales).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Paris en Clair',
  domain: 'www.parisenclair.com', // adresse canonique (le domaine nu redirige vers www)
  tagline: 'Comparatif éditorial des sites de paris agréés ANJ',

  // Éditeur personne physique (LCEN art. 6 : nom, domicile, téléphone, e-mail).
  // Si vous créez une société plus tard : passez type à 'company' et remplissez
  // legalForm, capital, rcs, siret et vat ; ils s'afficheront automatiquement.
  publisher: {
    type: 'individual' as 'individual' | 'company',
    company: 'Mədinə Qarayeva', // nom de l'éditeur (personne physique)
    legalForm: '',
    capital: '',
    address: 'Hüsü Hacıyev küçəsi, 35, Bakı 1009, Azerbaïdjan',
    rcs: '',
    siret: '',
    vat: '',
    director: 'Mədinə Qarayeva', // directeur de la publication
    email: 'mdinqarayeva04@gmail.com',
    phone: '+994 55 202 19 22',
  },

  host: {
    name: 'Vercel Inc.',
    address: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
    // Vercel ne publie pas de numéro de téléphone : contact via son formulaire.
    phone: 'https://vercel.com/contact',
  },


  // Identifiants Google (laisser vide si non utilisés). Ils ne se chargent
  // qu'après un clic sur « Tout accepter » dans le bandeau cookies.
  gaId: '', // ex. 'G-XXXXXXX'
  adsId: '', // ex. 'AW-XXXXXXX'

  // Rubrique « fonctionnement du comparatif » (art. L111-7 et D111-7 Code conso).
  totalLicensed: 16, // nombre d'opérateurs agréés sur la liste ANJ à la date de mise à jour
  lastReview: '14/12/2026', // date de la dernière vérification de la liste ANJ
  reviewFrequency: 'mensuelle',

};

// Message de mise en garde obligatoire (art. D. 320-2 CSI ; arrêté du 11 juillet 2023,
// communications commerciales en ligne). Il « ne peut pas être modifié ».
// Texte de l'article 1er :
// Outils de mesure réellement chargés (déduits des identifiants ci-dessus).
export const trackers = [
  ...(site.gaId ? ['Google Analytics 4'] : []),
  ...(site.adsId ? ['Google Ads (mesure des conversions)'] : []),
];

export const WARNING =
  "Les jeux d'argent et de hasard peuvent être dangereux : pertes d'argent, conflits familiaux, addiction… Retrouvez nos conseils sur joueurs-info-service.fr (09-74-75-13-13, appel non surtaxé)";
// Mise en forme de l'annexe pour les formats fixes : bandeau jaune, capitales noires, deux lignes.
export const WARNING_LINE1 = "LES JEUX D'ARGENT ET DE HASARD PEUVENT ETRE DANGEREUX : PERTES D'ARGENT, CONFLITS FAMILIAUX, ADDICTION…";
export const WARNING_LINE2 = 'RETROUVEZ NOS CONSEILS SUR JOUEURS-INFO-SERVICE.FR (09-74-75-13-13, APPEL NON SURTAXÉ)';

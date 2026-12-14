# Comparatif des sites de paris agréés ANJ (Next.js)

## Lancer
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # site statique dans le dossier /out
```
Le dossier `out/` s'héberge partout (Vercel, Netlify, OVH, cPanel…).

## À remplir
| Fichier | Contenu |
|---|---|
| `data/site.ts` | (rempli) Nom du site, domaine, éditeur (société, adresse, RCS, SIRET, TVA, directeur), hébergeur, outils de mesure, programmes d'affiliation |
| `data/brands.json` | Par marque : `affiliateUrl` (lien vers l'opérateur ; à remplacer par le lien d'affiliation officiel si un accord est signé, puis rétablir les mentions « Annonce » et de rémunération), `offer`, `offerTerms`, `rating` (ou `null`), `logo` |
| `public/logos/` | Logos officiels issus du kit média de chaque programme d'affiliation |

Ajouter une marque = ajouter un objet dans `brands.json` (uniquement des opérateurs présents sur la liste officielle de l'ANJ). Sa page `/avis/<slug>/` est créée automatiquement.

## Pages
- `/` : comparatif (une ligne par marque), guide, jeu responsable, FAQ
- `/avis/<slug>/` : fiche de chaque opérateur
- `/mentions-legales/`, `/confidentialite/`, `/methodologie/`

L'avertissement obligatoire, le 18+ et le bloc « Éditeur du site » apparaissent sur toutes les pages.

## Conformité
La liste complète des exigences (Google Ads, ANJ, Code de la consommation, LCEN, RGPD, cookies),
avec leur statut et leurs sources, est dans le document « Paris en Clair — audit de conformité ».
Points restant à votre charge : certification Google Ads (France), domaine parisenclair.com à votre nom,
ciblage des campagnes (France, adultes), message de mise en garde dans les annonces image,
mise à jour mensuelle des agréments et des offres, contrôle juridique final.

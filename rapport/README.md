# Rapport de Projet — LocaVite (LaTeX)

Ce dossier contient les sources LaTeX et le PDF compilé du rapport universitaire du projet **LocaVite** (Master M2I — Génie Logiciel, Université Mohammed Premier — Oujda).

## Contenu du dossier

- `rapport_locavite.tex` : source LaTeX complète (page de garde UMP avec logo, remerciements, résumé/abstract, 4 chapitres, diagramme TikZ, 7 extraits de code, 9 captures d'écran réelles, section outils d'IA, conclusion, bibliographie et annexes).
- `rapport_locavite.pdf` : document PDF compilé.
- `references.bib` : bibliographie BibLaTeX (17 références).
- `figures/` :
  - `logo_ump.png` : logo de l'Université Mohammed Premier ;
  - `login.png`, `register.png` : vues d'authentification ;
  - `vehicles.png`, `vehicle-detail.png` : catalogue et fiche véhicule ;
  - `reservation.png`, `payment.png`, `sale.png` : réservation, paiements et catalogue vente ;
  - `admin-dashboard.png`, `admin-fleet.png` : back-office administration et flotte.
  - `aws-ec2-build.png` : capture de la construction des images Docker sur AWS EC2.

## Prérequis

- Distribution LaTeX (MiKTeX ou TeX Live) incluant `pdflatex` et `biber`.

## Commandes de compilation

Depuis le dossier `rapport/` :

```bash
pdflatex -interaction=nonstopmode rapport_locavite.tex
biber rapport_locavite
pdflatex -interaction=nonstopmode rapport_locavite.tex
pdflatex -interaction=nonstopmode rapport_locavite.tex
```

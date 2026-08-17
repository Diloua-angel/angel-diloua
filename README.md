# Portfolio — Angel Diloua

Portfolio professionnel développé avec Angular 
Design : palette "Café & Code" — brun espresso / caramel sur fond beige parchemin,
typographie Fraunces (titres) + Inter (texte) + JetBrains Mono (tags et code).

## Lancer le projet en local

ng serve --open (le projet s'ouvre automatiquement ou ng serve
Puis ouvrir http://localhost:4200 )

## Structure

src/app/
├── components/
│   ├── header/     # navigation sticky
│   ├── hero/        # accroche + mini éditeur de code (signature visuelle)
│   ├── about/        # à propos
│   ├── skills/       # compétences par catégorie
│   ├── projects/     # grille de projets (données dans data/projects.ts)
│   ├── contact/       # email / LinkedIn / GitHub
│   └── footer/
└── data/
    └── projects.ts   


## Build de production
ng build


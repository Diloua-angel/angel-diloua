export interface Project {
  title: string;
  category: string;
  description: string;
  techs: string[];
  demoUrl: string;
  githubUrl: string;
  image: string;
  imageWebp?: string;
  image2x?: string;
  width?: number;
  height?: number;
}

export const PROJECTS: Project[] = [
  {
    title: 'Gestion Scolaire Académique',
    category: 'Application Web',
    description:
      'Application complète de gestion des notes, calcul automatique des moyennes, des rangs et génération automatisée de bulletins scolaires.',
    techs: ['Laravel', 'PostgreSQL', 'Tailwind CSS'],
    demoUrl: '',
    githubUrl: 'https://github.com/Diloua-angel/projet_eduschool',
    image: 'assets/projets/tableau .png',
  },
  {
    title: 'PharmaGestion',
    category: 'Logiciel Métier',
    description:
      'Système complet de suivi des stocks de médicaments, gestion avancée des fournisseurs, alertes de péremption et historique des transactions.',
    techs: ['HTML5', 'PHP', 'CSS', 'MySQL'],
    demoUrl: '',
    githubUrl: 'https://github.com/Diloua-angel',
    image: 'assets/projets/pharma.png',
  },
  {
    title: 'Portfolio Professionnel Responsive',
    category: 'Site Vitrine / Portfolio',
    description:
      "Conception et développement d'un portfolio personnel : interface moderne, Bento Grid asymétrique, mode sombre/clair persistant et animations fluides au défilement.",
    techs: ['HTML5 / CSS3', 'JavaScript', 'UI Premium'],
    demoUrl: '',
    githubUrl: 'https://github.com/Diloua-angel',
    image: 'assets/projets/portfolio.png',
  },
];

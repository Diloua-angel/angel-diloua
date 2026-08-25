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
    title: 'Calao-Doré',
    category: 'Site Vitrine',
    description:
      'site vitrine d\'un restaurant spécialisé dans la cuisine traditionnelle africaine, mettant en avant les plats, l\'histoire et la culture culinaire de la région.',
    techs: ['Angular', 'Vercel', 'GitHub', 'CSS3', 'Git'],
    demoUrl: 'https://calao-dore.vercel.app/',
    githubUrl: 'https://github.com/Diloua-angel/calao-dor-.git',
    image: 'assets/projets/image.png',
  },
    {
    title: 'Délice de Douala',
    category: 'Site web',
    description:
      'site web permettant à un utilisateur de donner son avis sur un restaurant, de consulter les avis des autres utilisateurs et de découvrir les plats proposés par le restaurant.',
    techs: ['Angular', 'CSS3', 'Vercel', 'GitHub', 'Git', 'HTML5', 'JavaScript'],
    demoUrl: 'https://delice-douala-swart.vercel.app/',
    githubUrl: 'https://github.com/Diloua-angel/delice-douala.git',
    image: 'assets/projets/image1.png',
  },
  {
    title: 'ChatDocs OHADA',
    category: 'Assistant IA',
    description:
      'Application web d\'un assistant IA pour la documentation juridique OHADA, permettant aux utilisateurs de poser des questions et d\'obtenir des réponses précises sur les textes juridiques et les procédures légales conformément aux lois camerounaises.',
    techs: ['Angular', 'FastAPI', 'Render', 'GitHub', 'Git'],
    demoUrl: 'https://chatdocs-web.onrender.com',
    githubUrl: 'https://github.com/ODC-ANGULAR-TALENT-LAB/Projet-de-Groupe-ChatDoc-OHADA-.git',
    image: 'assets/projets/chatdocs.jpeg',
  },
  {
    title: 'Portfolio Professionnel Responsive',
    category: 'Site Vitrine / Portfolio',
    description:
      "Portfolio professionnel responsive, mettant en avant mes compétences, mes projets et l'expérience d'une développeuse web, avec une navigation fluide et un design moderne.",
    techs: ['HTML5 / CSS3', 'JavaScript', 'UI Premium'],
    demoUrl: 'https://angeldiloua.vercel.app/',
    githubUrl: 'https://github.com/Diloua-angel/premium_portfolio.git',
    image: 'assets/projets/portfolio.png',
  },
  {
    title: 'Gestion Scolaire Académique',
    category: 'Application Web',
    description:
      'Application complète de gestion des notes, calcul automatique des moyennes, des rangs et génération automatisée de bulletins scolaires.',
    techs: ['Laravel', 'PostgreSQL', 'Tailwind CSS', 'Tabler', 'GitHub', 'Git', ],
    demoUrl: '',
    githubUrl: 'https://github.com/Diloua-angel/projet_eduschool',
    image: 'assets/projets/tableau .png',
  },

  
];

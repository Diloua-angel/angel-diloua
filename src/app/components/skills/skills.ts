import { Component } from '@angular/core';

interface SkillGroup {
  category: string;
  items: Skill[];
}

interface Skill {
  name: string;
  icon?: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrls: ['./skills.css'],
})
export class Skills {
  groups: SkillGroup[] = [
    { category: 'Front-end', items: [
      { name: 'HTML5', icon: 'html5' }, { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' }, { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Angular', icon: 'angular' }, { name: 'Bootstrap', icon: 'bootstrap' },
    ] },
    { category: 'Back-end', items: [
      { name: 'PHP', icon: 'php' }, { name: 'Laravel', icon: 'laravel' }, { name: 'C# (.NET)', icon: 'dotnet' },
    ] },
    { category: 'Données', items: [
      { name: 'PostgreSQL', icon: 'postgresql' }, { name: 'MySQL', icon: 'mysql' }, { name: 'SQLite', icon: 'sqlite' },
    ] },
    { category: 'Outils & design', items: [
      { name: 'Figma', icon: 'figma' }, { name: 'GitHub', icon: 'github' }, { name: 'GitLab', icon: 'gitlab' },
      { name: 'Git', icon: 'git' }, { name: 'Vercel', icon: 'vercel' },
      { name: 'Canva', icon: 'https://api.iconify.design/simple-icons:canva.svg' },
      { name: 'CapCut', icon: 'https://api.iconify.design/simple-icons:capcut.svg' },
      { name: 'Photoshop', icon: 'https://api.iconify.design/simple-icons:adobephotoshop.svg' },
    ] },
    { category: 'Outils IA', items: [
      { name: 'Claude', icon: 'claude' }, { name: 'Copilot', icon: 'githubcopilot' },
      { name: 'Antigravity', icon: 'google' }, { name: 'Google Stitch', icon: 'google' }, { name: 'Blackbox AI', icon: 'artificialintelligence' },
    ] },
    { category: 'Réseaux & sécurité', items: [
      { name: 'Administration des systèmes', icon: 'linux' }, { name: 'TCP/IP', icon: 'network' },
      { name: 'DNS', icon: 'dns' }, { name: 'DHCP', icon: 'server' }, { name: 'Cisco', icon: 'cisco' },
      { name: 'Authentification', icon: 'auth0' }, { name: 'Chiffrement', icon: 'letsencrypt' },
    ] },
  ];

  get skills(): Skill[] {
    return this.groups.flatMap((group) => group.items);
  }

  onIconError(skill: Skill): void {
    skill.icon = undefined;
  }
}

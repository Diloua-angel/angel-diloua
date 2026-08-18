import { Component } from '@angular/core';

interface SkillGroup {
  category: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrls: ['./skills.css'],
})
export class Skills {
  groups: SkillGroup[] = [
    { category: 'Front-end', items: ['HTML5 / CSS3', 'JavaScript', 'Tailwind CSS', 'Angular', 'Bootstrap'] },
    { category: 'Back-end', items: ['PHP', 'Laravel', 'C# (.NET)'] },
    { category: 'Données', items: ['PostgreSQL', 'MySQL', 'SQLite'] },
    { category: 'Outils & design', items: ['Figma', 'GitHub', 'GitLab', 'Git', 'Vercel', 'Canva'] },
    { category: 'Outils IA', items: ['Claude', 'Copilot', 'Antigravity', 'Google Stitch', 'Blackbox Ai'] },
    { category: 'Réseaux & sécurité', items: ['Administration des systèmes', 'TCP/IP', 'DNS', 'DHCP', 'Cisco' , 'Authentification', 'Chiffrement'] },
  ];
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
})
export class Hero {
  email = 'angelinediloua@gmail.com';
  emailSubject = 'Opportunité de Collaboration';
  whatsapp = 'https://wa.me/237687490079';
  github = 'https://github.com/Diloua-angel';
  linkedin = 'https://www.linkedin.com/in/angel-diloua-2a5b81256';
  cvPath = 'assets/CV-DILOUA-Angel.pdf';

  get mailtoLink(): string {
    return `mailto:${this.email}?subject=${encodeURIComponent(this.emailSubject)}`;
  }
}

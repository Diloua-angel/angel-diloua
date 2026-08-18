import { Component } from '@angular/core';
import { PROJECTS, Project } from '../../data/projects';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrls: ['./projects.css'],
})
export class Projects {
  projects: Project[] = PROJECTS;
}

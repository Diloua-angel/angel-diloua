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
  expandedDescriptions = new Set<string>();

  toggleDescription(title: string): void {
    if (this.expandedDescriptions.has(title)) {
      this.expandedDescriptions.delete(title);
    } else {
      this.expandedDescriptions.add(title);
    }
  }

  isDescriptionExpanded(title: string): boolean {
    return this.expandedDescriptions.has(title);
  }
}

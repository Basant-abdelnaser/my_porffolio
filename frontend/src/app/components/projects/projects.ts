import { Component, OnInit } from '@angular/core';
import { ProjectsService } from '../../projects-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projects: any[] = [];
  constructor(private projectsService: ProjectsService) {}
  ngOnInit(): void {
    this.projectsService.getProjects().subscribe((data) => {
      this.projects = data;
      console.log(this.projects);
    });
  }
}

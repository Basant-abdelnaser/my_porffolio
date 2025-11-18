import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProjectsService } from '../../projects-service';

@Component({
  selector: 'app-projects-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './projects-dashboard.html',
  styleUrl: './projects-dashboard.css',
})
export class ProjectsDashboard implements OnInit {
  projects: any[] = [];
  isEditModaOpen = false;
  editingProject: any = {
    _id: '',
    title: '',
    description: '',
    githup: '',
    liveDemo: '',
    techs: [],
    techsString: '',
  };
  constructor(private projectsService: ProjectsService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.projectsService.getProjects().subscribe((data) => {
      this.projects = data;
      console.log('projects loaded:', this.projects);
      this.cdr.detectChanges();
    });
  }

  onSubmit(
    projectTitle: HTMLInputElement,
    projectDescription: HTMLTextAreaElement,
    projectGithup: HTMLInputElement,
    projectLiveDemo: HTMLInputElement,
    projectTechs: HTMLInputElement
  ): void {
    if (
      !projectTitle.value.trim() ||
      !projectDescription.value.trim() ||
      !projectGithup.value.trim() ||
      !projectLiveDemo.value.trim() ||
      !projectTechs.value.trim()
    ) {
      alert('Please fill in all fields');
      return;
    }

    const techArray = projectTechs.value
      .split(',')
      .map((tech: string) => tech.trim())
      .filter((tech: string) => tech.trim() !== '');

    const data = {
      title: projectTitle.value.trim(),
      description: projectDescription.value.trim(),
      githup: projectGithup.value.trim(),
      liveDemo: projectLiveDemo.value.trim(),
      techs: techArray,
    };
    this.projectsService.addProject(data).subscribe((data) => {
      projectTitle.value = '';
      projectDescription.value = '';
      projectGithup.value = '';
      projectLiveDemo.value = '';
      projectTechs.value = '';
      this.loadData();
      alert('Project added successfully!');
    });

    console.log('project added:', this.projects);
  }

  editProject(id: string): void {
    const project = this.projects.find((p) => p._id === id);
    if (project) {
      this.editingProject = {
        ...project,
        techsString: project.techs.join(', '),
      };
      this.isEditModaOpen = true;
    }
  }

  updateProject(): void {
    const techArray = this.editingProject.techsString
      .split(',')
      .map((tech: string) => tech.trim())
      .filter((tech: string) => tech.trim() !== '');

    const updatedData = {
      title: this.editingProject.title,
      description: this.editingProject.description,
      githup: this.editingProject.githup,
      liveDemo: this.editingProject.liveDemo,
      techs: techArray,
    };

    this.projectsService.updateProject(this.editingProject._id, updatedData).subscribe({
      next: (response) => {
        console.log('Project updated:', response);
        this.loadData();
        this.closeEditModal();
        alert('Project updated successfully!');
        this.loadData();
      },
      error: (error) => {
        console.error('Error updating project:', error);
        alert('Failed to update project. Please try again.');
      },
    });
  }

  deleteProject(id: string): void {
    if (!confirm('Are you sure you want to delete this project?')) {
      return;
    }
    this.projectsService.deleteProject(id).subscribe({
      next: (response) => {
        console.log('Project deleted:', response);
        this.loadData();
      },
      error: (error) => {
        console.error('Error deleting project:', error);
        alert('Failed to delete project. Please try again.');
      },
    });
  }

  closeEditModal(): void {
    this.isEditModaOpen = false;
    this.editingProject = {
      _id: '',
      title: '',
      description: '',
      githup: '',
      liveDemo: '',
      techs: [],
      techsString: '',
    };
  }
}

import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SkillsService } from '../../skills-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './skills-dashboard.html',
  styleUrl: './skills-dashboard.css',
})
export class SkillsDashboard implements OnInit {
  skills: any[] = [];

  constructor(private SkillsService: SkillsService, private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.SkillsService.getSkill().subscribe((data) => {
      this.skills = data;
      console.log('skills loaded:', this.skills);
      this.cdr.detectChanges();
    });
  }

  onSubmit(skillName: HTMLInputElement, skillImg: HTMLInputElement): void {
    if (!skillName.value.trim() || !skillImg.value.trim()) {
      alert('Please fill in all fields');
      return;
    }
    const data = {
      name: skillName.value.trim(),
      image: skillImg.value.trim(),
    };
    console.log(' skill data', data);
    this.SkillsService.addSkill(data).subscribe((data) => {
      skillName.value = '';
      skillImg.value = '';
      this.loadData();
      alert('skill added successfully!');
    });

    console.log('skill added:', this.skills);
  }

  deleteSkill(id: string): void {
    if (!confirm('Are you sure you want to delete this project?')) {
      return;
    }
    this.SkillsService.deleteSkill(id).subscribe({
      next: (response) => {
        console.log('skill deleted:', response);
        this.loadData();
      },
      error: (error) => {
        console.error('Error deleting skill:', error);
        alert('Failed to delete skill. Please try again.');
      },
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { SkillsService } from '../../skills-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  skills: any[] = [];
  constructor(private skillsService: SkillsService) {}
  ngOnInit(): void {
    this.skillsService.getSkill().subscribe((data) => {
      this.skills = data;
      console.log(this.skills);
    });
  }
}

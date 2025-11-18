import { Component } from '@angular/core';

import { DashboardHeader } from './dashboard-header/dashboard-header';
import { RouterOutlet } from '@angular/router';
import { SkillsDashboard } from './skills-dashboard/skills-dashboard';
import { ProjectsDashboard } from './projects-dashboard/projects-dashboard';
import { ContactDashboard } from './contact-dashboard/contact-dashboard';
import { Home } from '../components/home/home';
import { HomeDashboard } from './home-dashboard/home-dashboard';
import { AboutDashboard } from './about-dashboard/about-dashboard';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterOutlet,
    DashboardHeader,
    SkillsDashboard,
    ProjectsDashboard,
    ContactDashboard,
    HomeDashboard,
    AboutDashboard,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}

import { provideRouter, Routes, withInMemoryScrolling } from '@angular/router';

import { Component } from '@angular/core';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { Components } from './components/components';
import { Dashboard } from './dashboard/dashboard';
import { AboutDashboard } from './dashboard/about-dashboard/about-dashboard';
import { SkillsDashboard } from './dashboard/skills-dashboard/skills-dashboard';
import { ProjectsDashboard } from './dashboard/projects-dashboard/projects-dashboard';

export const routes: Routes = [
  {
    path: '',
    component: Components,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
      { path: 'projects', component: Projects },
      { path: 'skills', component: Skills },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'about-dashboard', pathMatch: 'full' },
      { path: 'about', component: AboutDashboard },
      { path: 'skills', component: SkillsDashboard },
      { path: 'projects', component: ProjectsDashboard },
    ],
  },

  // { path: '**', component: Notfound },
];

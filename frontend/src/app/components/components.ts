import { Component } from '@angular/core';
import { Header } from './header/header';
import { Home } from './home/home';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-components',
  imports: [Header, Home, About, Skills, Projects, Contact, RouterOutlet],
  templateUrl: './components.html',
  styleUrl: './components.css',
})
export class Components {}

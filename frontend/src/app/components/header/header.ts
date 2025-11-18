import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuActive = false;
  headerShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';

  toggleMenu(): void {
    this.menuActive = !this.menuActive;
  }

  closeMenu(): void {
    this.menuActive = false;
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (window.scrollY > 100) {
      this.headerShadow = '0 5px 30px rgba(0, 0, 0, 0.1)';
    } else {
      this.headerShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
    }
  }
}

import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [RouterLink]
})
export class NavbarComponent {
  showNavbar = true;
  lastScrollTop = 0;
  isMobileMenuOpen = false;
  isNavbarFaded = false;

  // Detect scroll
  @HostListener('window:scroll', [])
  onWindowScroll() {
    const screenWidth = window.innerWidth;

    // Only enable scroll-hide above 786px AND if mobile menu is closed
    if (screenWidth <= 786 || this.isMobileMenuOpen) {
      this.showNavbar = true;
      this.isNavbarFaded = true;
      return;
    }

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > this.lastScrollTop && scrollTop > 50) {
      this.showNavbar = false; // scroll down → hide
    } else {
      this.showNavbar = true;  // scroll up → show
    }

    this.isNavbarFaded = scrollTop > 10;

    this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }

  // Toggle mobile menu
  toggleNavbar() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;

    // Disable background scroll when mobile menu is open
    document.body.style.overflow = this.isMobileMenuOpen ? 'hidden' : 'auto';
  }

  // Scroll to section
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });

      // Close mobile menu when clicking a link
      if (this.isMobileMenuOpen) {
        this.isMobileMenuOpen = false;
        document.body.style.overflow = 'auto';
      }
    }
  }

  // Handle resize
  @HostListener('window:resize', [])
  onWindowResize() {
    if (window.innerWidth <= 786) {
      this.showNavbar = true;
      this.isNavbarFaded = true;
    }
  }
}

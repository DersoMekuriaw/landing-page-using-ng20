import { Component, HostListener, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.html',
  imports: [CommonModule, RouterModule],
})
export class AppNavigation {
  isMenuOpen = false;
  @ViewChild('headerRef', { static: true }) headerRef!: ElementRef<HTMLElement>;
  @ViewChild('activeIndicator', { static: true }) activeIndicator!: ElementRef<HTMLElement>;
  @ViewChild('innerHeader', { static: true }) innerHeader!: ElementRef<HTMLElement>;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  constructor(private router: Router, private host: ElementRef) {
    // reposition on navigation end
    this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationEnd) {
        setTimeout(() => this.positionIndicator(), 0);
      }
    });
  }

  ngAfterViewInit(): void {
    // initial position
    setTimeout(() => this.positionIndicator(), 0);
  }

  private positionIndicator() {
    try {
      // find any link that currently has the router active class
      const activeLink = this.host.nativeElement.querySelector('a.active-link') as HTMLElement;
      const indicatorEl = this.activeIndicator?.nativeElement;
      const headerEl = this.headerRef?.nativeElement;
      if (!indicatorEl || !headerEl) return;

      // don't show indicator on small screens
      const viewportWidth = window.innerWidth;
      if (viewportWidth < 1024) { // hide for md and below
        indicatorEl.style.display = 'none';
        return;
      }

      if (!activeLink) {
        indicatorEl.style.display = 'none';
        return;
      }

      const linkRect = activeLink.getBoundingClientRect();
      const headerRect = headerEl.getBoundingClientRect();

      // center indicator under the link
      const indicatorWidth = 79; // px
  const left = linkRect.left - headerRect.left + linkRect.width / 2 - indicatorWidth / 2;

  indicatorEl.style.left = `${Math.round(left)}px`;
      // place at bottom of header
      indicatorEl.style.top = `${headerRect.height - 6}px`;

      indicatorEl.style.display = 'block';
    } catch (e) {
      // ignore errors silently
    }
  }

  @HostListener('window:resize')
  onResize() {
    setTimeout(() => this.positionIndicator(), 0);
  }

  @HostListener('document:click', ['$event'])
  onClick(event: Event) {
    const target = event.target as HTMLElement;
    // close mobile menu if click happened outside the header
    const header = this.headerRef?.nativeElement as HTMLElement;
    if (header && !header.contains(target)) {
      this.isMenuOpen = false;
    }
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event) {
    const ke = event as KeyboardEvent;
    if (ke.key === 'Escape' || ke.key === 'Esc') {
      this.isMenuOpen = false;
    }
  }
}

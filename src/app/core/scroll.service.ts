import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

/** Smooth, header-aware navigation between the landing page sections. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);

  /**
   * Jumps to a landing-page section from any route: in-page it scrolls
   * smoothly, from a product page it navigates home first (anchor scrolling
   * honours the sections' scroll-margin-top).
   */
  goToSection(sectionId: string): void {
    const onHome = this.router.url.split('#')[0] === '/';

    if (!onHome) {
      void this.router.navigate(['/'], { fragment: sectionId });
      return;
    }

    this.scrollToSection(sectionId);
    this.document.defaultView?.history.replaceState(null, '', `#${sectionId}`);
  }

  scrollToSection(sectionId: string): void {
    const view = this.document.defaultView;
    const prefersReducedMotion =
      view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    // "Início" goes back to the very top so the announcement bar is visible again.
    if (sectionId === 'inicio') {
      view?.scrollTo({ top: 0, behavior });
      return;
    }

    const target = this.document.getElementById(sectionId);
    if (!target) {
      return;
    }

    target.scrollIntoView({ behavior, block: 'start' });
  }
}

import {
  Directive,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  Renderer2,
  inject,
  input,
} from '@angular/core';

/**
 * Fades content in the first time it enters the viewport.
 * Usage: <div appReveal> or <div [appReveal]="120"> (delay in ms).
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly zone = inject(NgZone);

  readonly appReveal = input<number | string>(0);

  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const element = this.host.nativeElement;
    const delay = Number(this.appReveal()) || 0;

    this.renderer.addClass(element, 'reveal');
    if (delay > 0) {
      this.renderer.setStyle(element, '--reveal-delay', `${delay}ms`);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      this.renderer.addClass(element, 'is-visible');
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              continue;
            }

            this.renderer.addClass(element, 'is-visible');
            this.observer?.unobserve(element);
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );

      this.observer.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}

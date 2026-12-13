import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Official ELAINO logotype (lime wordmark + black arc).
 * Two raster variants are generated from the original artwork so the logo stays
 * legible on light and dark surfaces: `logo-elaino.webp` /
 * `logo-elaino-light.webp` (arc and dots in white).
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--logo-width]': 'width() ? width() + "px" : null',
  },
  template: `
    <img
      class="logo"
      [src]="source()"
      [alt]="label()"
      width="524"
      height="261"
      decoding="async"
    />
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .logo {
      display: block;
      width: var(--logo-width, 120px);
      height: auto;
    }
  `,
})
export class LogoComponent {
  /** Rendered logo width in pixels (height follows the artwork ratio). */
  readonly width = input<number>();
  readonly tone = input<'dark' | 'light'>('dark');
  readonly label = input('ELAINO');

  protected readonly source = computed(() =>
    this.tone() === 'light' ? 'images/logo-elaino-light.webp' : 'images/logo-elaino.webp',
  );
}

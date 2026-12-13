import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Sparkle {
  readonly x: string;
  readonly size: string;
  readonly duration: string;
  readonly delay: string;
  readonly drift: string;
  readonly opacity: string;
  readonly tint: string;
}

/** Deterministic pseudo-random so every render produces the same layout. */
const seeded = (seed: number): number => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

const TINTS = ['var(--green-500)', 'var(--festive-gold)', 'var(--festive-red)'];

/**
 * Light seasonal ambience: a handful of lime/gold/red sparkles drifting down.
 * Decorative only — hidden from assistive tech and disabled for reduced motion.
 */
@Component({
  selector: 'app-festive-sparkles',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    @for (sparkle of sparkles; track $index) {
      <span
        class="sparkle"
        [style.--x]="sparkle.x"
        [style.--s]="sparkle.size"
        [style.--d]="sparkle.duration"
        [style.--delay]="sparkle.delay"
        [style.--drift]="sparkle.drift"
        [style.--o]="sparkle.opacity"
        [style.--tint]="sparkle.tint"
      ></span>
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 55;
      display: block;
      overflow: hidden;
      pointer-events: none;
    }

    .sparkle {
      position: absolute;
      top: -6vh;
      left: var(--x);
      width: var(--s);
      height: var(--s);
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #ffffff 0%, var(--tint) 68%);
      opacity: var(--o);
      animation: festive-fall var(--d) linear var(--delay) infinite;
      will-change: transform;
    }

    @keyframes festive-fall {
      from {
        transform: translate3d(0, -8vh, 0);
      }

      to {
        transform: translate3d(var(--drift), 112vh, 0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host {
        display: none;
      }
    }
  `,
})
export class FestiveSparklesComponent {
  protected readonly sparkles: readonly Sparkle[] = Array.from({ length: 20 }, (_, index) => ({
    x: `${(seeded(index + 1) * 100).toFixed(2)}%`,
    size: `${(3 + seeded(index + 21) * 3.5).toFixed(1)}px`,
    duration: `${(14 + seeded(index + 41) * 10).toFixed(1)}s`,
    delay: `${(-seeded(index + 61) * 24).toFixed(1)}s`,
    drift: `${(seeded(index + 81) * 80 - 40).toFixed(0)}px`,
    opacity: (0.25 + seeded(index + 101) * 0.3).toFixed(2),
    tint: TINTS[index % TINTS.length],
  }));
}

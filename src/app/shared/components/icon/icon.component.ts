import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../../../models/icon.model';

/** Inline SVG icon set — no external icon dependency. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      class="icon"
      xmlns="http://www.w3.org/2000/svg"
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('arrow-left') {
          <path d="M19.5 12h-15"></path>
          <path d="M11 5.5 4.5 12l6.5 6.5"></path>
        }
        @case ('arrow-right') {
          <path d="M4.5 12h15"></path>
          <path d="m13 5.5 6.5 6.5-6.5 6.5"></path>
        }
        @case ('check') {
          <path d="m5 12.8 4.2 4.2L19 6.6"></path>
        }
        @case ('whatsapp') {
          <path
            fill="currentColor"
            stroke="none"
            d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z"
          ></path>
          <path
            fill="currentColor"
            stroke="none"
            d="M12.05 2A9.94 9.94 0 0 0 3.5 17.1L2.05 22l5.05-1.32A9.94 9.94 0 1 0 12.05 2Zm0 18.06a8.12 8.12 0 0 1-4.13-1.13l-.3-.18-3.06.8.82-2.99-.19-.31a8.12 8.12 0 1 1 6.86 3.81Z"
          ></path>
        }
        @case ('phone') {
          <path
            d="M21.5 16.9v2.6a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.55-3.04 19.3 19.3 0 0 1-5.94-5.94A19.6 19.6 0 0 1 1.77 3.9 2 2 0 0 1 3.76 1.7h2.6a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L7.46 9.48a15.8 15.8 0 0 0 5.94 5.94l1.15-1.15a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.72 2.04Z"
          ></path>
        }
        @case ('mail') {
          <rect x="2.2" y="4.5" width="19.6" height="15" rx="3"></rect>
          <path d="m3.4 6.6 7.5 5.3a2 2 0 0 0 2.2 0l7.5-5.3"></path>
        }
        @case ('pin') {
          <path d="M20 10.4c0 5.6-8 11.1-8 11.1s-8-5.5-8-11.1a8 8 0 0 1 16 0Z"></path>
          <circle cx="12" cy="10.2" r="2.9"></circle>
        }
        @case ('instagram') {
          <rect x="3" y="3" width="18" height="18" rx="5.2"></rect>
          <circle cx="12" cy="12" r="3.9"></circle>
          <circle cx="17.1" cy="6.9" r="1.05" fill="currentColor" stroke="none"></circle>
        }
        @case ('facebook') {
          <path
            fill="currentColor"
            stroke="none"
            d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.92 3.77-3.92 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.9h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z"
          ></path>
        }
        @case ('shield') {
          <path d="M12 2.8 4.8 5.9v5.5c0 4.5 3 8.3 7.2 9.8 4.2-1.5 7.2-5.3 7.2-9.8V5.9L12 2.8Z"></path>
          <path d="m9.2 11.9 2 2 3.7-3.9"></path>
        }
        @case ('truck') {
          <path d="M2.4 7.4A1.6 1.6 0 0 1 4 5.8h8.6a1.6 1.6 0 0 1 1.6 1.6v9.2H2.4Z"></path>
          <path d="M14.2 10h3.4a2 2 0 0 1 1.7.9l1.9 2.7v3H14.2"></path>
          <circle cx="6.6" cy="18.4" r="1.8"></circle>
          <circle cx="17.4" cy="18.4" r="1.8"></circle>
        }
        @case ('headset') {
          <path d="M4 13.2v-.9a8 8 0 0 1 16 0v.9"></path>
          <rect x="2.6" y="12.8" width="4.1" height="6.2" rx="1.7"></rect>
          <rect x="17.3" y="12.8" width="4.1" height="6.2" rx="1.7"></rect>
          <path d="M20 19v.6a2.4 2.4 0 0 1-2.4 2.4H13.4"></path>
        }
        @case ('sparkle') {
          <path
            d="M12 2.6 13.9 8a3.4 3.4 0 0 0 2.1 2.1l5.4 1.9-5.4 1.9a3.4 3.4 0 0 0-2.1 2.1L12 21.4l-1.9-5.4a3.4 3.4 0 0 0-2.1-2.1L2.6 12 8 10.1A3.4 3.4 0 0 0 10.1 8L12 2.6Z"
          ></path>
        }
        @case ('snowflake') {
          <path d="M12 3v18"></path>
          <path d="M4.2 7.5l15.6 9"></path>
          <path d="M19.8 7.5l-15.6 9"></path>
          <path d="M9.6 4.6 12 7l2.4-2.4"></path>
          <path d="M9.6 19.4 12 17l2.4 2.4"></path>
        }
        @case ('plus') {
          <path d="M12 5.6v12.8"></path>
          <path d="M5.6 12h12.8"></path>
        }
        @case ('close') {
          <path d="M6.2 6.2l11.6 11.6"></path>
          <path d="M17.8 6.2 6.2 17.8"></path>
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
    }

    .icon {
      display: block;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  readonly strokeWidth = input(1.8);
}

import { DOCUMENT, Injectable, inject } from '@angular/core';

/**
 * Seasonal switch for the Christmas styling.
 *
 * Active automatically during December. For previews or to opt out:
 * `?tema=natal` forces the theme on and `?tema=normal` forces it off.
 */
@Injectable({ providedIn: 'root' })
export class FestiveService {
  private readonly document = inject(DOCUMENT);

  readonly isFestive = this.detect();

  private detect(): boolean {
    const view = this.document.defaultView;
    const theme = view ? new URLSearchParams(view.location.search).get('tema') : null;

    if (theme === 'natal') {
      return true;
    }

    if (theme === 'normal') {
      return false;
    }

    return new Date().getMonth() === 11;
  }
}

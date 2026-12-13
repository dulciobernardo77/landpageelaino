import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../../../services/site.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

/**
 * Social proof rendered as WhatsApp conversations. The copy comes from
 * `SiteService.testimonials`, which currently holds clearly marked example
 * content to be replaced by the team.
 */
@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective, IconComponent],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css',
})
export class TestimonialsComponent {
  protected readonly testimonials = inject(SiteService).testimonials;

  protected initials(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }
}

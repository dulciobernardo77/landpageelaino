import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../../services/site.service';
import { IconComponent } from '../icon/icon.component';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LogoComponent, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected readonly site = inject(SiteService);

  protected readonly year = new Date().getFullYear();
}

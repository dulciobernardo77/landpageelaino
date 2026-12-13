import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SiteService } from '../../../../services/site.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { LogoComponent } from '../../../../shared/components/logo/logo.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, LogoComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected readonly site = inject(SiteService);

  protected readonly pillars: readonly { title: string; text: string }[] = [
    {
      title: 'Poucos produtos, bem escolhidos',
      text: 'Cada produto é selecionado pela utilidade e pela simplicidade de uso.',
    },
    {
      title: 'Atendimento direto',
      text: 'Falamos consigo por telefone ou WhatsApp, sem intermediários.',
    },
    {
      title: 'Pagamento na entrega',
      text: 'Recebe o produto primeiro e só depois paga. Simples assim.',
    },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconName } from '../../../../models/icon.model';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

interface Benefit {
  readonly icon: IconName;
  readonly title: string;
  readonly text: string;
}

@Component({
  selector: 'app-benefits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective],
  templateUrl: './benefits.component.html',
  styleUrl: './benefits.component.css',
})
export class BenefitsComponent {
  protected readonly items: readonly Benefit[] = [
    {
      icon: 'shield',
      title: 'Pagamento na entrega',
      text: 'Só paga quando receber o produto. Sem adiantamentos e sem surpresas.',
    },
    {
      icon: 'truck',
      title: 'Entrega grátis em Luanda',
      text: 'Entregamos gratuitamente em toda a província de Luanda, diretamente à sua porta.',
    },
    {
      icon: 'headset',
      title: 'Atendimento próximo',
      text: 'Acompanhamos cada cliente por telefone e WhatsApp, antes e depois da compra.',
    },
    {
      icon: 'sparkle',
      title: 'Facilidade e comodidade',
      text: 'Produtos simples de usar, escolhidos para poupar o seu tempo e esforço.',
    },
  ];
}

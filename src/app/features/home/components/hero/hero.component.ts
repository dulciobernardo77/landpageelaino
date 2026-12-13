import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FestiveService } from '../../../../core/festive.service';
import { ScrollService } from '../../../../core/scroll.service';
import { SiteService } from '../../../../services/site.service';
import { ProductsService } from '../../../../services/products.service';
import { WhatsappService } from '../../../../services/whatsapp.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { IconName } from '../../../../models/icon.model';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  protected readonly site = inject(SiteService);
  protected readonly festive = inject(FestiveService);
  private readonly scrollService = inject(ScrollService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly products = inject(ProductsService).products;

  protected readonly trust: readonly { label: string; icon: IconName }[] = [
    { label: 'Pagamento só na entrega', icon: 'shield' },
    { label: 'Entrega grátis em toda Luanda', icon: 'truck' },
    { label: 'Encomenda em 1 minuto pelo WhatsApp', icon: 'whatsapp' },
  ];

  /** Lowest catalogue price, used as the entry price anchor. */
  protected readonly fromPrice = this.lowestPriceLabel();

  protected goToProducts(): void {
    this.scrollService.scrollToSection('produtos');
  }

  private lowestPriceLabel(): string | null {
    let lowest: number | null = null;

    for (const product of this.products) {
      if (product.priceAmount === null) {
        continue;
      }

      lowest = lowest === null ? product.priceAmount : Math.min(lowest, product.priceAmount);
    }

    return lowest === null ? null : this.whatsapp.formatPrice(lowest);
  }
}

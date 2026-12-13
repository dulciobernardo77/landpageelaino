import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { buildOfferBundles, OfferBundle } from '../../../../core/quantity-discount';
import { Product } from '../../../../models/product.model';
import { ProductsService } from '../../../../services/products.service';
import { WhatsappService } from '../../../../services/whatsapp.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

/**
 * Products block: each product is presented as a pack of two units (already
 * discounted and flagged as the best seller) next to the single unit, ordered
 * straight through WhatsApp.
 */
@Component({
  selector: 'app-product-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, RevealDirective],
  templateUrl: './product-section.component.html',
  styleUrl: './product-section.component.css',
})
export class ProductSectionComponent {
  private readonly productsService = inject(ProductsService);
  private readonly whatsapp = inject(WhatsappService);

  protected readonly products = this.productsService.products;
  private readonly activeSlug = signal(this.products[0]?.slug ?? '');

  protected readonly activeProduct = computed<Product | undefined>(() =>
    this.productsService.findBySlug(this.activeSlug()),
  );

  private readonly bundles = computed<readonly OfferBundle[]>(() => {
    const product = this.activeProduct();

    if (product === undefined || product.priceAmount === null) {
      return [];
    }

    return buildOfferBundles(product.priceAmount);
  });

  /** The highlighted "leve 2 unidades" pack. */
  protected readonly pairBundle = computed<OfferBundle | null>(
    () => this.bundles().find((bundle) => bundle.quantity === 2) ?? null,
  );

  /** The single unit, shown as the smaller entry option. */
  protected readonly singleBundle = computed<OfferBundle | null>(
    () => this.bundles().find((bundle) => bundle.quantity === 1) ?? null,
  );

  protected select(slug: string): void {
    this.activeSlug.set(slug);
  }

  protected price(value: number): string {
    return this.whatsapp.formatPrice(value);
  }

  protected orderLink(product: Product, quantity: number): string {
    return this.whatsapp.buildOrderLink(product, quantity);
  }
}

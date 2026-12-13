import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { QUANTITY_DISCOUNTS } from '../../../../core/quantity-discount';
import { ProductImage } from '../../../../models/product.model';
import { ProductsService } from '../../../../services/products.service';
import { WhatsappService } from '../../../../services/whatsapp.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

const MAX_QUANTITY = 99;

@Component({
  selector: 'app-product-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RouterLink, RevealDirective],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly products = inject(ProductsService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly title = inject(Title);

  protected readonly maxQuantity = MAX_QUANTITY;
  protected readonly tiers = QUANTITY_DISCOUNTS;
  protected readonly slug = signal(this.route.snapshot.paramMap.get('slug') ?? '');
  protected readonly quantity = signal(1);
  protected readonly activeImage = signal(0);

  protected readonly product = computed(() => this.products.findBySlug(this.slug()));

  protected readonly images = computed<readonly ProductImage[]>(() => {
    const product = this.product();

    if (!product) {
      return [];
    }

    return product.gallery?.length ? product.gallery : [{ src: product.image, alt: product.imageAlt }];
  });

  protected readonly mainImage = computed(
    () => this.images()[this.activeImage()] ?? this.images()[0],
  );

  protected readonly subtotal = computed(() => {
    const product = this.product();
    return product ? this.whatsapp.subtotal(product, this.quantity()) : null;
  });

  protected readonly subtotalLabel = computed(() => {
    const subtotal = this.subtotal();
    return subtotal === null ? null : this.whatsapp.formatPrice(subtotal);
  });

  protected readonly discountTier = computed(() => {
    const product = this.product();
    return product ? this.whatsapp.discount(product, this.quantity()) : null;
  });

  protected readonly discountPercent = computed(() => this.discountTier()?.percent ?? null);

  protected readonly discountLabel = computed(() => {
    const product = this.product();
    const value = product ? this.whatsapp.discountValue(product, this.quantity()) : 0;
    return value > 0 ? this.whatsapp.formatPrice(value) : null;
  });

  protected readonly total = computed(() => {
    const product = this.product();
    return product ? this.whatsapp.total(product, this.quantity()) : null;
  });

  protected readonly totalLabel = computed(() => {
    const total = this.total();
    return total === null ? null : this.whatsapp.formatPrice(total);
  });

  protected readonly orderLink = computed(() => {
    const product = this.product();
    return product ? this.whatsapp.buildOrderLink(product, this.quantity()) : null;
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.slug.set(params.get('slug') ?? '');
      this.quantity.set(1);
      this.activeImage.set(0);
    });

    effect(() => {
      const product = this.product();
      this.title.setTitle(product ? `${product.name} — ELAINO` : 'Produto não encontrado — ELAINO');
    });
  }

  protected decrease(): void {
    this.quantity.update((value) => Math.max(1, value - 1));
  }

  protected increase(): void {
    this.quantity.update((value) => Math.min(MAX_QUANTITY, value + 1));
  }

  protected selectImage(index: number): void {
    this.activeImage.set(index);
  }
}

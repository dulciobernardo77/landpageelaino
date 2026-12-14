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

/** Delivery periods the visitor can choose when scheduling. */
const DELIVERY_PERIODS: readonly string[] = ['Manhã', 'Tarde'];

/** Local calendar day as yyyy-mm-dd (used as the date input minimum). */
function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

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
  protected readonly deliveryPeriods = DELIVERY_PERIODS;
  protected readonly minDeliveryDate = toIsoDate(new Date());
  protected readonly slug = signal(this.route.snapshot.paramMap.get('slug') ?? '');
  protected readonly quantity = signal(1);
  protected readonly activeImage = signal(0);
  /** Selected colour option id (the first colour is pre-selected). */
  protected readonly color = signal('');
  /** Preferred delivery day (yyyy-mm-dd) and period; both optional. */
  protected readonly deliveryDate = signal('');
  protected readonly deliveryPeriod = signal('');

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

  private readonly selectedColor = computed(() => {
    const colors = this.product()?.colors ?? [];
    return colors.find((option) => option.id === this.color()) ?? null;
  });

  protected readonly orderLink = computed(() => {
    const product = this.product();

    if (!product) {
      return null;
    }

    return this.whatsapp.buildOrderLink(product, this.quantity(), {
      color: this.selectedColor()?.label,
      deliveryDate: this.deliveryDate() || undefined,
      deliveryPeriod: this.deliveryPeriod() || undefined,
    });
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const slug = params.get('slug') ?? '';
      this.slug.set(slug);
      this.quantity.set(1);
      this.activeImage.set(0);
      this.color.set(this.products.findBySlug(slug)?.colors?.[0]?.id ?? '');
      this.deliveryDate.set('');
      this.deliveryPeriod.set('');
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

  protected selectColor(id: string): void {
    this.color.set(id);
  }

  protected selectPeriod(period: string): void {
    this.deliveryPeriod.set(period);
  }

  protected onDeliveryDate(event: Event): void {
    this.deliveryDate.set((event.target as HTMLInputElement).value);
  }

  protected clearSchedule(): void {
    this.deliveryDate.set('');
    this.deliveryPeriod.set('');
  }
}

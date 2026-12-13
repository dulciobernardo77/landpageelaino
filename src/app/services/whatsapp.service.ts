import { Injectable, inject } from '@angular/core';
import { QuantityDiscount, resolveQuantityDiscount } from '../core/quantity-discount';
import { Product } from '../models/product.model';
import { SiteService } from './site.service';

/**
 * Builds WhatsApp order links. The number comes from `SiteService`, so the
 * whole flow keeps a single configuration point.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly site = inject(SiteService);

  /** Unit price × quantity, before any discount. */
  subtotal(product: Product, quantity: number): number | null {
    if (product.priceAmount === null || quantity < 1) {
      return null;
    }

    return product.priceAmount * Math.max(1, Math.trunc(quantity));
  }

  /** Active volume discount for the quantity, or null below the first tier. */
  discount(product: Product, quantity: number): QuantityDiscount | null {
    if (product.priceAmount === null) {
      return null;
    }

    return resolveQuantityDiscount(quantity);
  }

  /** Money taken off the subtotal. */
  discountValue(product: Product, quantity: number): number {
    const subtotal = this.subtotal(product, quantity);
    const tier = this.discount(product, quantity);

    if (subtotal === null || tier === null) {
      return 0;
    }

    return Math.round((subtotal * tier.percent) / 100);
  }

  /** Final total (subtotal − discount), or null while the price is unknown. */
  total(product: Product, quantity: number): number | null {
    const subtotal = this.subtotal(product, quantity);

    if (subtotal === null) {
      return null;
    }

    return subtotal - this.discountValue(product, quantity);
  }

  /**
   * Angolan retail writes thousands with a dot (“18.000 Kz”); the pt-AO
   * currency format uses a non-breaking space, so the grouping is explicit.
   */
  formatPrice(value: number): string {
    const grouped = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${grouped} Kz`;
  }

  /** Order summary exactly as it should arrive in the chat. */
  buildOrderMessage(product: Product, quantity: number): string {
    const amount = Math.max(1, Math.trunc(quantity));
    const subtotal = this.subtotal(product, amount);
    const tier = this.discount(product, amount);
    const discount = this.discountValue(product, amount);

    const lines = [
      'Olá! Gostaria de fazer uma encomenda na ELAINO.',
      '',
      '*Detalhes da encomenda:*',
      '',
      `Produto: ${product.name}`,
      `Quantidade: ${amount} ${amount === 1 ? 'unidade' : 'unidades'}`,
    ];

    if (product.price) {
      lines.push(`Preço unitário: ${product.price}`);
    }

    if (subtotal !== null) {
      if (tier !== null && discount > 0) {
        lines.push(`Subtotal: ${this.formatPrice(subtotal)}`);
        lines.push(`Desconto (${tier.percent}%): -${this.formatPrice(discount)}`);
      }

      lines.push(`Total: ${this.formatPrice(subtotal - discount)}`);
    }

    lines.push('', 'Gostaria de receber mais informações sobre a entrega.', '', 'Obrigado!');

    return lines.join('\n');
  }

  /** wa.me link with the message pre-filled — the visitor still presses send. */
  buildOrderLink(product: Product, quantity: number): string {
    const message = this.buildOrderMessage(product, quantity);
    return `https://wa.me/${this.site.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
}

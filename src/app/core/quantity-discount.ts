/**
 * Volume discount policy shared by the product page and the WhatsApp order.
 * Single offer: 20% off when buying 2 units. Change it here — it applies to
 * every product in the catalogue.
 */
export interface QuantityDiscount {
  /** Minimum quantity that unlocks the tier. */
  readonly minQuantity: number;
  /** Percentage taken off the subtotal. */
  readonly percent: number;
}

export const QUANTITY_DISCOUNTS: readonly QuantityDiscount[] = [
  { minQuantity: 2, percent: 20 },
];

/** Best tier for the given quantity, or null when no discount applies. */
export function resolveQuantityDiscount(quantity: number): QuantityDiscount | null {
  const amount = Math.max(1, Math.trunc(quantity));
  let best: QuantityDiscount | null = null;

  for (const tier of QUANTITY_DISCOUNTS) {
    if (amount >= tier.minQuantity && (best === null || tier.percent > best.percent)) {
      best = tier;
    }
  }

  return best;
}

/** One price option rendered as a card in the home offer section. */
export interface OfferBundle {
  readonly quantity: number;
  /** Unit price × quantity, before the tier discount. */
  readonly subtotal: number;
  readonly discountPercent: number;
  readonly discountValue: number;
  /** Final price of the bundle. */
  readonly total: number;
  /** Total divided by the quantity — the number the offer cards highlight. */
  readonly unitPrice: number;
}

/** Quantities offered on the home page. Keep the order ascending. */
export const OFFER_QUANTITIES: readonly number[] = [1, 2, 4];

/** Price breakdown for every offered quantity of a product. */
export function buildOfferBundles(
  priceAmount: number,
  quantities: readonly number[] = OFFER_QUANTITIES,
): readonly OfferBundle[] {
  return quantities.map((quantity) => {
    const subtotal = priceAmount * quantity;
    const tier = resolveQuantityDiscount(quantity);
    const discountValue = tier === null ? 0 : Math.round((subtotal * tier.percent) / 100);
    const total = subtotal - discountValue;

    return {
      quantity,
      subtotal,
      discountPercent: tier?.percent ?? 0,
      discountValue,
      total,
      unitPrice: Math.round(total / quantity),
    };
  });
}

/** Human copy of the tiers, e.g. “20% a partir de 2 un.”. */
export function describeQuantityDiscounts(): string {
  const parts = QUANTITY_DISCOUNTS.map(
    (tier) => `${tier.percent}% a partir de ${tier.minQuantity} un.`,
  );

  return parts.join(', ');
}

export interface ProductImage {
  readonly src: string;
  readonly alt: string;
}

/** Option the visitor picks on the product page before ordering. */
export interface ProductColor {
  readonly id: string;
  readonly label: string;
  /** CSS colour used for the swatch dot. */
  readonly swatch: string;
}

export interface Product {
  /** URL identifier, used by /produto/:slug */
  readonly slug: string;
  readonly name: string;
  readonly category: string;
  readonly tagline: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  /**
   * Photos for the home offer cards: the single product for the 1-unit card
   * and two products for the 2-unit card. Falls back to `image`.
   */
  readonly offerImages?: {
    readonly single: ProductImage;
    readonly pair: ProductImage;
  };
  /** Label of the colour picker, e.g. "Cor do balde". Absent when there is no choice. */
  readonly colorLabel?: string;
  /** Colour options rendered as a radio group on the product page. */
  readonly colors?: readonly ProductColor[];
  /** Extra photos shown on the product page. Defaults to the main image. */
  readonly gallery?: readonly ProductImage[];
  readonly features: readonly string[];
  readonly benefits: readonly string[];
  /** Formatted price for display. Null while the team has not confirmed one. */
  readonly price: string | null;
  /** Numeric price used to calculate the order total; keep in sync with `price`. */
  readonly priceAmount: number | null;
  readonly priceNote: string;
}

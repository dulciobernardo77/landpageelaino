export interface ProductImage {
  readonly src: string;
  readonly alt: string;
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

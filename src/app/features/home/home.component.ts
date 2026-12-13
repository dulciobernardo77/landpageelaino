import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { ContactComponent } from './components/contact/contact.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProductSectionComponent } from './components/product-section/product-section.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';

/**
 * Single-page composition: the whole landing page lives here.
 * Flow mirrors a conversion page — promise, products with pricing, reasons to
 * trust us, social proof, contact.
 */
@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    BenefitsComponent,
    ProductSectionComponent,
    AboutComponent,
    TestimonialsComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-product-section />
    <app-benefits />
    <app-about />
    <app-testimonials />
    <app-contact />
  `,
})
export class HomeComponent {}

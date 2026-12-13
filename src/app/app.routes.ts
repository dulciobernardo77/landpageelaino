import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'ELAINO — Produtos práticos para o dia a dia',
  },
  {
    path: 'produto/:slug',
    loadComponent: () =>
      import('./features/products/pages/product-details/product-details.component').then(
        (module) => module.ProductDetailsComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];

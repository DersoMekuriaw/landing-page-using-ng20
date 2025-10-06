import { Routes } from '@angular/router';

import { AppAboutUs } from './features/about-us/about-us';
import { AppContactUs } from './features/contact-us/contact-us';
import { AppPricings } from './features/pricings/pricings';
import { AppProductFeatures } from './features/product-features/product-features';

export const routes: Routes = [
  {
    path: 'about',
    component: AppAboutUs,
  },
  {
    path: 'product-fetaures',
    component: AppProductFeatures,
  },
  {
    path: 'pricings',
    component: AppPricings,
  },
  {
    path: 'contact-us',
    component: AppContactUs
  },
  { path: '**', redirectTo: '' },

];

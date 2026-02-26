import { Routes } from '@angular/router';
import { UserFormComponent } from './user-form/user-form';
import { ProductsComponent } from './products/products';
import { CartComponent } from './cart/cart';

export const routes: Routes = [
  { path: '', component: UserFormComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'cart', component: CartComponent }
];

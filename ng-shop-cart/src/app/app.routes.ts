import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { CartComponent } from './components/cart/cart.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: '', component: ProductListComponent, canActivate: [authGuard] },
    { path: 'products', redirectTo: '', pathMatch: 'full' },
    { path: 'products/new', component: ProductFormComponent, canActivate: [authGuard] },
    { path: 'product/:id', component: ProductDetailComponent, canActivate: [authGuard] },
    { path: 'cart', component: CartComponent, canActivate: [authGuard] },
    { path: '**', component: NotFoundComponent }
];

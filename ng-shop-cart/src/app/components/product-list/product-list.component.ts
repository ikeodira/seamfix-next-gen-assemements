import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { StateService } from '../../services/state.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../product-card/product-card.component';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  cart: Product[] = [];
  loading$: any;
  error$: any;

  constructor(
    private productService: ProductService,
    private stateService: StateService,
    private router: Router
  ) {
    this.loading$ = this.stateService.loading$;
    this.error$ = this.stateService.error$;
  }

  ngOnInit(): void {
    this.stateService.setLoading(true);
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.stateService.setProducts(products);
      },
      error: (err) => {
        // Error is already handled by interceptor/service but we might want to update local state if not done
        // Actually ProductService re-throws, so we catch here to update global error state
        this.stateService.setError(err.message);
      }
    });

    combineLatest([
      this.stateService.products$,
      this.stateService.searchQuery$,
      this.stateService.cart$
    ]).subscribe(([products, query, cart]) => {
      this.products = products;
      this.cart = cart;

      if (!query) {
        this.filteredProducts = products;
      } else {
        this.filteredProducts = products.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase())
        );
      }
    });
  }

  isProductInCart(product: Product): boolean {
    return this.cart.some(p => p.id === product.id);
  }

  onProductClick(product: Product): void {
    this.router.navigate(['/product', product.id], { queryParams: { category: product.category } });
  }
}

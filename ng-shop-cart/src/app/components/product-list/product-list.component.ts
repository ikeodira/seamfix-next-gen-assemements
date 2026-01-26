import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../../product-card/product-card.component';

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

  constructor(private productService: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
    });

    this.productService.getSearchQuery().subscribe(query => {
      if (!query) {
        this.filteredProducts = this.products;
      } else {
        this.filteredProducts = this.products.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase())
        );
      }
    });
  }

  isProductInCart(product: Product): boolean {
    return this.productService.isInCart(product);
  }

  onProductClick(product: Product): void {
    this.router.navigate(['/product', product.id], { queryParams: { category: product.category } });
  }
}

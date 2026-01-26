import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  category: string = '';
  isInCart: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.category = this.route.snapshot.queryParamMap.get('category') || '';

    if (id) {
      this.productService.getProductById(id).subscribe(product => {
        this.product = product;
        this.isInCart = this.productService.isInCart(product);
      });
    }
  }

  toggleCart(): void {
    if (!this.product) return;

    if (this.isInCart) {
      this.productService.removeFromCart(this.product.id);
      this.isInCart = false;
    } else {
      this.productService.addToCart(this.product);
      this.isInCart = true;
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}

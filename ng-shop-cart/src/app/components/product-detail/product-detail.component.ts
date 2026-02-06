import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { StateService } from '../../services/state.service';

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
    private productService: ProductService,
    private stateService: StateService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.category = this.route.snapshot.queryParamMap.get('category') || '';

    if (id) {
      // Fetch product
      this.productService.getProductById(id).subscribe(product => {
        this.product = product;
        // Check if in cart
        this.checkIfInCart();
      });
    }

    // Subscribe to cart changes to update isInCart live
    this.stateService.cart$.subscribe(() => {
      this.checkIfInCart();
    });
  }

  checkIfInCart(): void {
    if (this.product) {
      const cart = this.stateService.cart$.getValue();
      this.isInCart = cart.some(p => p.id === this.product!.id);
    }
  }

  toggleCart(): void {
    if (!this.product) return;

    if (this.isInCart) {
      this.stateService.removeFromCart(this.product.id);
    } else {
      this.stateService.addToCart(this.product);

    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}

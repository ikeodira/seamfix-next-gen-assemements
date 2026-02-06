import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../../services/state.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cartItems: Product[] = [];

  constructor(private stateService: StateService) { }

  ngOnInit(): void {
    this.stateService.cart$.subscribe(items => {
      this.cartItems = items;
    });
  }

  removeFromCart(id: number): void {
    this.stateService.removeFromCart(id);
  }
}

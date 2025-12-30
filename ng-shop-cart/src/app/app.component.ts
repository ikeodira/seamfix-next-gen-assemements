import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavbarComponent, ProductCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'Urban Explorer Backpack',
      description: 'Durable, water-resistant backpack with multiple compartments.',
      price: 79.99,
      imageUrl: '/images/backpack.png'
    },
    {
      id: 2,
      name: 'Noise-Cancelling Headphones',
      description: 'Immersive sound quality with active noise cancellation.',
      price: 199.99,
      imageUrl: '/images/headphones.png'
    },
    {
      id: 3,
      name: 'Ceramic Coffee Mug',
      description: 'Minimalist ceramic mug, perfect for your morning brew.',
      price: 12.50,
      imageUrl: '/images/mug.png'
    },
    {
      id: 4,
      name: 'Running Sneakers',
      description: 'Lightweight and breathable sneakers designed for comfort.',
      price: 89.99,
      imageUrl: '/images/shoes.png'
    },
    {
      id: 5,
      name: 'Analog Wristwatch',
      description: 'Classic design with a genuine leather strap.',
      price: 149.50,
      imageUrl: '/images/watch.png'
    }
  ];

  filteredProducts: Product[] = [...this.products];
  cart: Product[] = [];

  handleSearch(query: string) {
    if (!query) {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase())
      );
    }
  }

  addToCart(product: Product) {
    this.cart.push(product);
  }

  isProductInCart(product: Product): boolean {
    return this.cart.some(p => p.id === product.id);
  }
}

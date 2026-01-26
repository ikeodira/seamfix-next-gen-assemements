import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  cartCount: number = 0;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.getCart().subscribe(cart => {
      this.cartCount = cart.length;
    });
  }

  handleSearch(query: string) {
    this.productService.setSearchQuery(query);
  }
}

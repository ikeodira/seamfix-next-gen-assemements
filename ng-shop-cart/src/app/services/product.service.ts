import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';
  private cart: Product[] = [];
  private cartSubject = new BehaviorSubject<Product[]>([]);
  private searchSubject = new BehaviorSubject<string>('');

  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?category=${category}`);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  addToCart(product: Product): void {
    if (!this.isInCart(product)) {
      this.cart.push(product);
      this.cartSubject.next(this.cart);
    }
  }

  removeFromCart(productId: number): void {
    this.cart = this.cart.filter(p => p.id !== productId);
    this.cartSubject.next(this.cart);
  }

  getCart(): Observable<Product[]> {
    return this.cartSubject.asObservable();
  }

  isInCart(product: Product): boolean {
    return this.cart.some(p => p.id === product.id);
  }

  setSearchQuery(query: string): void {
    this.searchSubject.next(query);
  }

  getSearchQuery(): Observable<string> {
    return this.searchSubject.asObservable();
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

export interface AppState {
    products: Product[];
    cart: Product[];
    loading: boolean;
    error: string | null;
    searchQuery: string;
}

const initialState: AppState = {
    products: [],
    cart: [],
    loading: false,
    error: null,
    searchQuery: '',
};

@Injectable({
    providedIn: 'root',
})
export class StateService {
    private state = new BehaviorSubject<AppState>(initialState);

    public products$ = new BehaviorSubject<Product[]>(initialState.products);
    public cart$ = new BehaviorSubject<Product[]>(initialState.cart);
    public loading$ = new BehaviorSubject<boolean>(initialState.loading);
    public error$ = new BehaviorSubject<string | null>(initialState.error);
    public searchQuery$ = new BehaviorSubject<string>(initialState.searchQuery);

    constructor() {
        this.state.subscribe(state => {
            this.products$.next(state.products);
            this.cart$.next(state.cart);
            this.loading$.next(state.loading);
            this.error$.next(state.error);
            this.searchQuery$.next(state.searchQuery);
        });
    }


    setProducts(products: Product[]): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, products, loading: false, error: null });
    }

    addProduct(product: Product): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, products: [...currentState.products, product] });
    }

    setCart(cart: Product[]): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, cart });
    }

    addToCart(product: Product): void {
        const currentState = this.state.getValue();
        // Check if product is already in cart to match previous logic
        if (!currentState.cart.some(p => p.id === product.id)) {
            this.state.next({ ...currentState, cart: [...currentState.cart, product] });
        }
    }

    removeFromCart(productId: number): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, cart: currentState.cart.filter(p => p.id !== productId) });
    }

    setLoading(loading: boolean): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, loading });
    }

    setError(error: string | null): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, error, loading: false });
    }

    setSearchQuery(query: string): void {
        const currentState = this.state.getValue();
        this.state.next({ ...currentState, searchQuery: query });
    }
}

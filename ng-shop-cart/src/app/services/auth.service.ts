import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly USER_EMAIL_KEY = 'userEmail';
    private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());

    isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

    constructor() { }

    private hasToken(): boolean {
        return !!localStorage.getItem(this.USER_EMAIL_KEY);
    }

    login(email: string): void {
        localStorage.setItem(this.USER_EMAIL_KEY, email);
        this.isAuthenticatedSubject.next(true);
    }

    logout(): void {
        localStorage.removeItem(this.USER_EMAIL_KEY);
        this.isAuthenticatedSubject.next(false);
    }

    isLoggedIn(): boolean {
        return this.isAuthenticatedSubject.value;
    }

    getCurrentUser(): string | null {
        return localStorage.getItem(this.USER_EMAIL_KEY);
    }
}

import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class ErrorHandlerService {
    constructor() { }

    public handleError(error: HttpErrorResponse): Observable<never> {
        let errorMessage = 'An unknown error occurred!';

        if (error.error instanceof ErrorEvent) {
            // Client-side/network error
            errorMessage = `A network error occurred. Please check your connection.`;
        } else {
            // Backend returned an unsuccessful response code
            switch (error.status) {
                case 400:
                    errorMessage = 'We could not understand your request. Please try again.';
                    break;
                case 401:
                    errorMessage = 'You need to log in to access this.';
                    break;
                case 403:
                    errorMessage = 'You do not have permission to perform this action.';
                    break;
                case 404:
                    errorMessage = 'The requested resource was not found.';
                    break;
                case 500:
                    errorMessage = 'Something went wrong on our end. Please try again later.';
                    break;
                default:
                    errorMessage = 'An unexpected error occurred. Please try again.';
                    break;
            }
        }

        return throwError(() => new Error(errorMessage));
    }
}

import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const userEmail = localStorage.getItem('userEmail');

    if (userEmail) {
        const authReq = req.clone({
            headers: req.headers.set('X-User-Email', userEmail)
        });
        return next(authReq);
    }

    return next(req);
};

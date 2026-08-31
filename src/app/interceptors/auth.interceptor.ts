import { HttpInterceptorFn } from '@angular/common/http';
import { getToken } from '../services/token-storage';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = getToken();
  if (!token || !req.url.startsWith('/api')) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};

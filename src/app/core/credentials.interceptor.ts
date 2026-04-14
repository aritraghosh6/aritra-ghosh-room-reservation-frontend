import { HttpInterceptorFn } from '@angular/common/http';

/** Send cookies (JWT + XSRF) on every API call. */
export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.startsWith('/api')) {
    return next(req.clone({ withCredentials: true }));
  }
  return next(req);
};

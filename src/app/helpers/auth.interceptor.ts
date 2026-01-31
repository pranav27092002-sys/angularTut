import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = JSON.parse(localStorage.getItem('loginData')!).token;
  const newReq = req.clone({
    setHeaders: {
      authorization: `bearer ${authToken}`,
    },
  });
  return next(newReq);
};

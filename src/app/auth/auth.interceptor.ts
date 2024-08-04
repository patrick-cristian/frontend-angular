// import { HttpInterceptorFn } from '@angular/common/http';

// export const authInterceptor: HttpInterceptorFn = (req, next) => {
//   const token = getJwtToken();
//   console.log(token);
//   if (token) {
//     req = req.clone({
//       setHeaders: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//   }
//   return next(req);
// };

// const isLocalStorageAvailable = typeof localStorage !== undefined;

// function getJwtToken(): string | null {
//   if (isLocalStorageAvailable)
//     return localStorage.getItem('jwt-token');
//   return null;
// }

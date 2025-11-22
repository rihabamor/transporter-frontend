import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

// Récupérer le token JWT depuis le localStorage
  const token = localStorage.getItem('auth_token');
  
  // Si un token existe, cloner la requête et ajouter l'en-tête Authorization
  if (token) {
    const clonedRequest = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(clonedRequest);
  }

  return next(req);
};

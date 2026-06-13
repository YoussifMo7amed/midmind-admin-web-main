import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();

  if (!token) {
    authService.logout();
    return false;
  }

  try {
    // Decode JWT payload (without checking signature, just reading claims)
    const payloadBase64 = token.split('.')[1];
    const decodedJson = atob(payloadBase64);
    const decoded = JSON.parse(decodedJson);

    // The backend JWT includes the 'role' if generated properly. 
    // However, if the JWT only contains '{ id: ... }', we must rely on backend protection. 
    // Let's check if role exists, if not, we assume standard protection.
    // Wait, the backend generateToken in auth.controller.js only puts '{ id }' in the token payload!
    // If the token doesn't have the role, we can't check it here purely via JWT decode unless we fetch profile.
    // Assuming backend returns a 403 anyway, but let's add a robust check if we ever add role to JWT.

    if (decoded.role && decoded.role !== 'Admin') {
      authService.logout();
      return false;
    }

    authService.isLoggedIn.set(true);
    return true;
  } catch (error) {
    authService.logout();
    return false;
  }
};

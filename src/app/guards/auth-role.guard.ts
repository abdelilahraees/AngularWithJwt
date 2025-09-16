import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../auth/services/auth.service";

export const authRoleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const expectedRoles = route.data['roles'] as string[];


  console.log(expectedRoles)
  if (!expectedRoles || expectedRoles.length === 0) {
    return false;
  }

  if (authService.hasAnyRole(expectedRoles)) {
    return true;
  } else {
    router.navigate(['/unauthorized']);
    return false;
  }
};

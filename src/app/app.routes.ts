import {Routes} from '@angular/router';
import {LoginComponent} from "./auth/login/login.component";
import {AdminPageComponent} from "./pages/admin-page/admin-page.component";
import {PublicPageComponent} from "./pages/public-page/public-page.component";
import {authenticatedGuard} from "./guards/authenticated.guard";
import {authRoleGuard} from "./guards/auth-role.guard";
import {ProductComponent} from "./featurces/Product/product/product.component";

export const routes: Routes = [
  {
    path: 'login', component: LoginComponent
  },
  {
    path: 'admin',
    component: AdminPageComponent,
    canActivate: [authenticatedGuard, authRoleGuard],
    data: {roles: ["ADMIN"]}
  },
  {
    path: '', component: PublicPageComponent
  },
  {
    path: 'products', component: ProductComponent, canActivate: [authenticatedGuard]
  }

];

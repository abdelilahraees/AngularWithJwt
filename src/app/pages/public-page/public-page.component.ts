import { Component } from '@angular/core';
import {AuthService} from "../../auth/services/auth.service";

@Component({
  selector: 'app-public-page',
  standalone: true,
  imports: [],
  templateUrl: './public-page.component.html',
  styleUrl: './public-page.component.css'
})
export class PublicPageComponent {
  constructor(public authService:AuthService) {
  }

  isAuthenticated():boolean{
    console.log(this.authService.getDecodedToken()+"----->")
    return this.authService.isAuthenticated()
  }


}

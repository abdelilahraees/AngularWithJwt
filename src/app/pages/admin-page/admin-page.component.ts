import {Component} from '@angular/core';
import {AuthService} from "../../auth/services/auth.service";
import {JsonPipe} from "@angular/common";

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [
    JsonPipe
  ],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.css'
})
export class AdminPageComponent {
  constructor(public authService: AuthService) {
  }

  isAuthenticated(): boolean {
    console.log(this.authService.getDecodedToken() + "----->")
    return this.authService.isAuthenticated()
  }


}

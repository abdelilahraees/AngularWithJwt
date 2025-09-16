import {Component} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgIf} from "@angular/common";
import {AuthService} from "../services/auth.service";
import {Router} from "@angular/router";

interface loginForm {
  username: FormControl<string>
  password: FormControl<string>
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
  form!: FormGroup<loginForm>

  constructor(private fb: FormBuilder, private authService: AuthService,private route:Router) {
    this.form = this.fb.group({
        username: this.fb.nonNullable.control("", Validators.required),
        password: this.fb.nonNullable.control("", Validators.required)
      }
    )
  }

  f() {
    return this.form.controls
  }

  submit() {
    console.log(this.form.value)
    if (this.form.value.username && this.form.value.password)
      this.authService.login(this.form.value.username, this.form.value.password).subscribe({
        next: (res) => {
          this.authService.setToken(res['access_token'])
          if(this.authService.hasRole("ADMIN")){
          this.route.navigate(['/admin'])
          }else{
            this.route.navigate(['/'])
          }
        },
        error: (e) => {
          console.log(e)
        }
      })

  }

}

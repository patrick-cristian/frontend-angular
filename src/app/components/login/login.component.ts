import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
  loginForm: any;
  constructor(private fb: FormBuilder, private auth: AuthService) { }

  ngOnInit():void {
    this.loginForm = this.fb.group({
      username:['', Validators.required],
      password:['', Validators.required],
    })
  }

  onSubmit():void {
    if (this.loginForm.valid) {
      const username = this.loginForm.get('username').value;
      const password = this.loginForm.get('password').value;
      this.auth.login(username, password).subscribe(
        (response: any) => {
          console.log('response', response);
        }
      )
    }
  }
}
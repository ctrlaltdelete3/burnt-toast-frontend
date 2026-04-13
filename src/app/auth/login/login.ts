import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  errorMessage = '';

  onSubmit() {
    if (this.form.invalid) return;
    const { username, password } = this.form.value;

    this.authService.login(username!, password!).subscribe({
      next: () => this.router.navigate(['/app']),
      error: () => (this.errorMessage = 'Wrong username or password.'),
    });
  }
}

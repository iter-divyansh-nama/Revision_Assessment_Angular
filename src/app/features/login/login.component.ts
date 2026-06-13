import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthFacade } from '../../store/auth/auth.facade';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authFacade = inject(AuthFacade);

  isLoading$ = this.authFacade.isLoading$;
  error$ = this.authFacade.error$;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.getRawValue();
    this.authFacade.login({ email: email!, password: password! });
  }

  /** Helper to quickly fill in known Platzi Fake Store demo credentials */
  fillDemoCredentials(role: 'admin' | 'customer'): void {
    if (role === 'admin') {
      this.loginForm.setValue({ email: 'admin@mail.com', password: 'admin123' });
    } else {
      this.loginForm.setValue({ email: 'john@mail.com', password: 'changeme' });
    }
  }
}

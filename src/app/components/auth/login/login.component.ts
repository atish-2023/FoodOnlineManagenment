import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  isSubmitting: boolean = false;
  private readonly API_URL = 'http://localhost:4000/api/users';


  showPassword: boolean = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private toastService: ToastService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, this.emailValidator]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Email validator
  emailValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    if (!value) return null;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return { invalidEmail: true };
    }
    return null;
  }

  // Get error message for form field
  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field && field.errors && field.touched) {
      if (field.errors['required']) {
        return fieldName === 'email' ? 'Email address is required' : 'Password is required';
      }
      if (field.errors['email'] || field.errors['invalidEmail']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return 'Password must be at least 6 characters long';
      }
    }
    return '';
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.toastService.error('Please fill in all required fields correctly');
      this.markAllFieldsAsTouched();
      return;
    }

    if (this.isSubmitting) return;

    this.isSubmitting = true;
    const { email, password } = this.loginForm.value;

    this.http.post(`${this.API_URL}/login`, {
      email: email.trim(),
      password
    })
      .subscribe({
        next: (res: any) => {
          // Store token and user info in localStorage
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));

          // Show success message
          this.toastService.success(res.message || 'Login successful! Redirecting...');

          // Redirect based on user role with slight delay for user experience
          setTimeout(() => {
            this.redirectUserBasedOnRole(res.user.role);
          }, 1000);
        },
        error: (err: HttpErrorResponse) => {
          console.error('Login error:', err);
          const errorMessage = err.error?.message || 'Login failed. Please check your credentials.';
          this.toastService.error(errorMessage);
          this.isSubmitting = false;
        },
        complete: () => {
          // Note: Don't set isSubmitting to false here as we want to keep the loading state during redirect
        }
      });
  }

  private redirectUserBasedOnRole(role: string): void {
    console.log('Redirecting user with role:', role);

    switch (role.toLowerCase()) {
      case 'admin':
        this.router.navigate(['/admin/admindashboard']);
        break;
      case 'customer':
        this.router.navigate(['/customer/customerdashboard']);
        break;
      case 'delivery':
        this.router.navigate(['/deliverystaff/deliverystaffdashboard']);
        break;
      default:
        this.toastService.warning('Unknown user role. Redirecting to home.');
        this.router.navigate(['/home']);
        break;
    }
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      this.loginForm.get(key)?.markAsTouched();
    });
  }
}

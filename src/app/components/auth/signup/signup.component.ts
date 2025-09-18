import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule]
})
export class SignupComponent {
  signupForm: FormGroup;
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
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), this.nameValidator]],
      email: ['', [Validators.required, Validators.email, this.emailValidator]],
      userrole: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6), this.passwordStrengthValidator]],
      confirm: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  // Custom validators
  nameValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    if (!value) return null;
    
    if (!/^[a-zA-Z\s]+$/.test(value)) {
      return { invalidName: true };
    }
    return null;
  }

  emailValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim();
    if (!value) return null;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return { invalidEmail: true };
    }
    return null;
  }

  passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    
    if (!hasUpperCase || !hasLowerCase || !hasNumeric) {
      return { weakPassword: true };
    }
    return null;
  }

  passwordMatchValidator(form: AbstractControl): ValidationErrors | null {
    const password = form.get('password');
    const confirm = form.get('confirm');
    
    if (!password || !confirm) return null;
    
    return password.value === confirm.value ? null : { mismatch: true };
  }

  // Get error message for form field
  getFieldError(fieldName: string): string {
    const field = this.signupForm.get(fieldName);
    if (field && field.errors && field.touched) {
      if (field.errors['required']) return `${this.getFieldDisplayName(fieldName)} is required`;
      if (field.errors['email']) return 'Please enter a valid email address';
      if (field.errors['invalidEmail']) return 'Please enter a valid email address';
      if (field.errors['minlength']) return `${this.getFieldDisplayName(fieldName)} must be at least ${field.errors['minlength'].requiredLength} characters`;
      if (field.errors['invalidName']) return 'Name should only contain letters and spaces';
      if (field.errors['weakPassword']) return 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }
    
    if (fieldName === 'confirm' && this.signupForm.errors?.['mismatch'] && field?.touched) {
      return 'Passwords do not match';
    }
    
    return '';
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      name: 'Full name',
      email: 'Email',
      userrole: 'Role',
      password: 'Password',
      confirm: 'Confirm password'
    };
    return displayNames[fieldName] || fieldName;
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.toastService.error('Please fill in all required fields correctly');
      this.markAllFieldsAsTouched();
      return;
    }

    if (this.isSubmitting) return;

    this.isSubmitting = true;
    const { name, email, userrole, password } = this.signupForm.value;

    this.http.post(`${this.API_URL}/register`, {
      name: name.trim(),
      email: email.trim(),
      role: userrole,
      password
    })
    .subscribe({
      next: (res: any) => {
        this.toastService.success(res.message || 'Account created successfully!');
        this.signupForm.reset();
        
        // Navigate to login after short delay
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err: HttpErrorResponse) => {
        console.error('Registration error:', err);
        const errorMessage = err.error?.message || 'Registration failed. Please try again.';
        this.toastService.error(errorMessage);
        this.isSubmitting = false;
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.signupForm.controls).forEach(key => {
      this.signupForm.get(key)?.markAsTouched();
    });
  }

}

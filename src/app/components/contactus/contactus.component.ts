import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule]
})
export class ContactusComponent implements OnInit {
  contactForm!: FormGroup;
  submitted = false;
  formErrors: any = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(50)]],
      subject: ['', [Validators.required, Validators.maxLength(50)]],
      message: ['', [Validators.required, Validators.maxLength(500)]]
    });
  }

  // convenience getter
  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.validateForm();

    if (this.contactForm.valid) {
      console.log('Form Submitted!', this.contactForm.value);
      // Optionally reset form after submission
      // this.contactForm.reset();
      // this.submitted = false;
    }
  }

  validateForm(): void {
    for (const field in this.f) {
      if (this.f[field].errors) {
        if (this.f[field].errors['required']) {
          this.formErrors[field] = `${this.capitalize(field)} is required.`;
        } else if (this.f[field].errors['maxlength']) {
          this.formErrors[field] = `${this.capitalize(field)} cannot exceed ${this.f[field].errors['maxlength'].requiredLength} characters.`;
        } else if (this.f[field].errors['email']) {
          this.formErrors[field] = `Enter a valid email address.`;
        } else {
          this.formErrors[field] = '';
        }
      } else {
        this.formErrors[field] = '';
      }
    }
  }

  capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}

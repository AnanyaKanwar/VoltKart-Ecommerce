import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-signup',
  imports: [CommonModule, FormsModule],
  templateUrl: './signup-user.html',
  styleUrl: './signup-user.css'
})
export class SignupComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  error = '';
  loading = false;
  showSuccessToast = false;
  showUserExistsPopup = false;

  constructor(private auth: AuthService, private router: Router, private cdr: ChangeDetectorRef) {}

  signup() {
    // Validation
    if (!this.name.trim()) {
      this.error = 'Please enter your name';
      return;
    }

    if (this.name.trim().length < 2) {
      this.error = 'Name must be at least 2 characters';
      return;
    }

    if (!this.email.trim()) {
      this.error = 'Please enter an email address';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      this.error = 'Please enter a valid email address';
      return;
    }

    if (!this.password) {
      this.error = 'Please enter a password';
      return;
    }

    if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.loading = true;
    this.error = '';

    // Call backend signup API
    this.auth.signup({
      name: this.name,
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (response) => {
        // Show success toast
        this.showSuccessToast = true;
        this.cdr.detectChanges();

        // Auto navigate to home after 1.5 seconds
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1500);
      },
      error: (error) => {
        console.error('Signup error:', error);
        this.error = error.error?.message || 'Email already exists or signup failed';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}

import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login-user.html',
  styleUrl: './login-user.css'
})
export class LoginComponent {

  email = '';
  password = '';
  error = '';
  loading = false;
  showNoUserPopup = false;
  showSuccessLoginToast = false;

  constructor(private auth: AuthService, private router: Router, private cdr: ChangeDetectorRef) {}

  login() {
    if (!this.email.trim()) {
      this.error = 'Please enter an email address';
      return;
    }

    if (!this.password) {
      this.error = 'Please enter a password';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      this.error = 'Please enter a valid email address';
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth.login(this.email, this.password).subscribe({
      next: (response) => {
        this.showSuccessLoginToast = true;
        this.cdr.detectChanges();

        if (response.data.user.role === 'admin') {
          setTimeout(() => {
            this.router.navigate(['/admin']);
          }, 1500);
        } else {
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 1500);
        }
      },
      error: (error) => {
        console.error('Login error:', error);
        this.error = error.error?.message || 'Invalid email or password';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}

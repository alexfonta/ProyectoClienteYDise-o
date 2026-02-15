import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = signal('');
  password = signal('');
  error = signal('');
  loading = signal(false);

  constructor(private auth: AuthService, private router: Router) {}

  async login() {
    this.error.set('');
    this.loading.set(true);
    try {
      const user = await this.auth.login(this.username(), this.password());
      if (user.role === 'chef') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/menu']);
      }
    } catch (err) {
      this.error.set('Usuario o contraseña inválidos');
    } finally {
      this.loading.set(false);
    }
  }
}

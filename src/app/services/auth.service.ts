import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/users';
  currentUser = signal<User | null>(null);

  constructor(private http: HttpClient, private router: Router) {
    this.loadUser();
  }

  login(username: string, password: string) {
    return this.http.get<User[]>(this.apiUrl).toPromise().then(users => {
      const user = users?.find(u => u.username === username && u.password === password);
      if (user) {
        this.currentUser.set(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        return user;
      }
      throw new Error('Invalid credentials');
    });
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/home']);
  }

  private loadUser() {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      this.currentUser.set(JSON.parse(stored));
    }
  }

  isLoggedIn() {
    return this.currentUser() !== null;
  }

  isChef() {
    return this.currentUser()?.role === 'chef';
  }
}

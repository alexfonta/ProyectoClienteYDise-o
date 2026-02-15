import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Dish } from '../models';

@Injectable({ providedIn: 'root' })
export class DishesService {
  private apiUrl = 'http://localhost:3000/dishes';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Dish[]>(this.apiUrl).toPromise();
  }

  getEnabled() {
    return this.http.get<Dish[]>(`${this.apiUrl}?enabled=true`).toPromise();
  }

  getById(id: string) {
    return this.http.get<Dish>(`${this.apiUrl}/${id}`).toPromise();
  }

  create(dish: Omit<Dish, 'id'>) {
    return this.http.post<Dish>(this.apiUrl, dish).toPromise();
  }

  update(id: string, dish: Partial<Dish>) {
    return this.http.patch<Dish>(`${this.apiUrl}/${id}`, dish).toPromise();
  }

  delete(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`).toPromise();
  }

  toggle(id: string, enabled: boolean) {
    return this.http.patch<Dish>(`${this.apiUrl}/${id}`, { enabled }).toPromise();
  }
}

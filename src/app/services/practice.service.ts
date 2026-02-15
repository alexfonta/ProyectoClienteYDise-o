import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PracticeService {
  private data = [
    { id: '1', title: 'Práctica 1', description: 'Descripción de la práctica 1' },
    { id: '2', title: 'Práctica 2', description: 'Descripción de la práctica 2' },
    { id: '3', title: 'Práctica 3', description: 'Descripción de la práctica 3' }
  ];

  getAll() { return this.data; }
  getById(id: string) { return this.data.find(d => d.id === id) ?? null; }
}

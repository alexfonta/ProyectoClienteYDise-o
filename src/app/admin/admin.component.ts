import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DishesService } from '../services/dishes.service';
import { Dish } from '../models';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  dishes = signal<Dish[]>([]);
  form!: FormGroup;
  editingId = signal<string | null>(null);
  loading = signal(false);
  message = signal('');

  constructor(
    private dishesService: DishesService,
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService
  ) {
    if (!auth.isChef()) {
      this.router.navigate(['/menu']);
    }
  }

  ngOnInit() {
    this.initForm();
    this.loadDishes();
  }

  initForm() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      description: ['', [Validators.required, Validators.maxLength(200)]],
      price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      category: ['', Validators.required],
      image: [''],
      enabled: [true]
    });
  }

  async loadDishes() {
    this.loading.set(true);
    try {
      const data = await this.dishesService.getAll();
      if (data) {
        this.dishes.set(data);
      }
    } finally {
      this.loading.set(false);
    }
  }

  async saveDish() {
    if (!this.form.valid) {
      this.message.set('Formulario inválido');
      return;
    }

    this.loading.set(true);
    try {
      if (this.editingId()) {
        await this.dishesService.update(this.editingId()!, this.form.value);
        this.message.set('Plato actualizado');
      } else {
        await this.dishesService.create(this.form.value);
        this.message.set('Plato creado');
      }
      this.form.reset({ enabled: true });
      this.editingId.set(null);
      this.loadDishes();
    } finally {
      this.loading.set(false);
    }
  }

  editDish(dish: Dish) {
    this.form.patchValue(dish);
    this.editingId.set(dish.id);
  }

  cancelEdit() {
    this.form.reset({ enabled: true });
    this.editingId.set(null);
  }

  async deleteDish(id: string) {
    if (confirm('¿Estás seguro de que quieres eliminar este plato?')) {
      this.loading.set(true);
      try {
        await this.dishesService.delete(id);
        this.loadDishes();
      } finally {
        this.loading.set(false);
      }
    }
  }

  async toggleDish(id: string, enabled: boolean) {
    try {
      await this.dishesService.toggle(id, !enabled);
      this.loadDishes();
    } catch (err) {
      console.error(err);
    }
  }
}

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DishesService } from '../services/dishes.service';
import { Dish } from '../models';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  dishes = signal<Dish[]>([]);
  filtered = signal<Dish[]>([]);
  categories = signal<string[]>([]);
  
  sortBy = signal('');
  categoryFilter = signal('');
  loading = signal(false);

  constructor(private dishesService: DishesService) {}

  async ngOnInit() {
    this.loading.set(true);
    try {
      const data = await this.dishesService.getEnabled();
      if (data) {
        this.dishes.set(data);
        this.filtered.set(data);
        this.updateCategories();
      }
    } finally {
      this.loading.set(false);
    }
  }

  updateCategories() {
    const cats = new Set(this.dishes().map(d => d.category));
    this.categories.set(Array.from(cats).sort());
  }

  applyFilters() {
    let result = [...this.dishes()];

    if (this.categoryFilter()) {
      result = result.filter(d => d.category === this.categoryFilter());
    }

    if (this.sortBy() === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortBy() === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    this.filtered.set(result);
  }

  onFilterChange() {
    this.applyFilters();
  }
}

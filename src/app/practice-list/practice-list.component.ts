import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PracticeService } from '../services/practice.service';

@Component({
  selector: 'app-practice-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './practice-list.component.html',
  styleUrls: ['./practice-list.component.css']
})
export class PracticeListComponent {
  practices = [] as any;

  constructor(private svc: PracticeService) {
    this.practices = this.svc.getAll();
  }
}

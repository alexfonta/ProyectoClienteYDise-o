import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PracticeService } from '../services/practice.service';

@Component({
  selector: 'app-practice-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './practice-detail.component.html',
  styleUrls: ['./practice-detail.component.css']
})
export class PracticeDetailComponent {
  practice: any = null;

  constructor(route: ActivatedRoute, private svc: PracticeService) {
    const id = route.snapshot.params['id'];
    this.practice = this.svc.getById(id);
  }
}

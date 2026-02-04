import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PathologyService } from '../../services/pathology.service';
import { finalize } from 'rxjs/operators';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  totalTests: number = 0;
  totalOrdersToday: number = 0;
  pendingResults: number = 0;
  totalCompleted: number = 0;
  loading: boolean = false;

  constructor(
    private pathologyService: PathologyService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading = true;
    forkJoin({
      tests: this.pathologyService.getAllTests(),
      todayOrders: this.pathologyService.getTodayOrders(),
      pendingOrders: this.pathologyService.getPendingOrders(),
      allOrders: this.pathologyService.getAllOrders()
    })
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (res) => {
          this.totalTests = res.tests.length;
          this.totalOrdersToday = res.todayOrders.length;
          this.pendingResults = res.pendingOrders.length;
          this.totalCompleted = res.allOrders.filter(o => o.status === 'COMPLETED').length;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading dashboard stats', err);
        }
      });
  }
}

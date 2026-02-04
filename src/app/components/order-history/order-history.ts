import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PathologyService } from '../../services/pathology.service';
import { TestOrder } from '../../models/pathology.models';
import { finalize } from 'rxjs/operators';

@Component({
    selector: 'app-order-history',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './order-history.html',
    styleUrl: './order-history.scss',
})
export class OrderHistoryComponent implements OnInit {
    orders: TestOrder[] = [];
    loading: boolean = false;

    constructor(
        private pathologyService: PathologyService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.loadAllOrders();
    }

    loadAllOrders(): void {
        this.loading = true;
        this.pathologyService.getAllOrders()
            .pipe(finalize(() => {
                this.loading = false;
                this.cdr.detectChanges();
            }))
            .subscribe({
                next: (data) => {
                    this.orders = data.sort((a, b) => b.id! - a.id!);
                    this.cdr.detectChanges();
                },
                error: (err) => {
                    console.error('Error loading order history', err);
                }
            });
    }

    getStatusClass(status: string): string {
        switch (status?.toLowerCase()) {
            case 'completed': return 'badge bg-success';
            case 'pending': return 'badge bg-warning text-dark';
            default: return 'badge bg-secondary';
        }
    }
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PathologyService } from '../../services/pathology.service';
import { TestOrder, ResultEntry } from '../../models/pathology.models';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-result-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './result-entry.html',
  styleUrl: './result-entry.scss',
})
export class ResultEntryComponent implements OnInit {
  pendingOrders: TestOrder[] = [];
  selectedOrder: TestOrder | null = null;
  resultForm: FormGroup;
  loading: boolean = false;
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private pathologyService: PathologyService,
    private cdr: ChangeDetectorRef
  ) {
    this.resultForm = this.fb.group({
      resultValue: ['', Validators.required],
      technicianNotes: ['']
    });
  }

  ngOnInit(): void {
    this.loadPendingOrders();
  }

  loadPendingOrders(): void {
    this.loading = true;
    this.pathologyService.getPendingOrders()
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (orders) => {
          this.pendingOrders = orders;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading pending orders', err);
        }
      });
  }

  selectOrder(order: TestOrder): void {
    this.selectedOrder = order;
    this.resultForm.reset();
    this.successMessage = '';
    this.cdr.detectChanges();
  }

  onSubmit(): void {
    if (this.resultForm.valid && this.selectedOrder) {
      this.loading = true;
      const resultData: ResultEntry = {
        orderId: this.selectedOrder.id!,
        resultValue: this.resultForm.value.resultValue,
        technicianNotes: this.resultForm.value.technicianNotes
      };

      this.pathologyService.submitResult(resultData)
        .pipe(finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: () => {
            this.successMessage = `Result submitted for #${this.selectedOrder?.orderNumber}`;
            this.pendingOrders = this.pendingOrders.filter(o => o.id !== this.selectedOrder?.id);
            this.selectedOrder = null;
            setTimeout(() => {
              this.successMessage = '';
              this.cdr.detectChanges();
            }, 3000);
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error submitting result', err);
          }
        });
    }
  }
}

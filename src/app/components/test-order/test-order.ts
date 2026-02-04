import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PathologyService } from '../../services/pathology.service';
import { TestMaster, TestOrder } from '../../models/pathology.models';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-test-order',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './test-order.html',
  styleUrl: './test-order.scss',
})
export class TestOrderComponent implements OnInit {
  orderForm: FormGroup;
  availableTests: TestMaster[] = [];
  todayOrders: TestOrder[] = [];
  loading: boolean = false;
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private pathologyService: PathologyService,
    private cdr: ChangeDetectorRef
  ) {
    this.orderForm = this.fb.group({
      patientName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      testSearch: ['', Validators.required],
      testMasterId: [null, Validators.required],
      orderDate: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.loading = true;
    this.pathologyService.getAllTests()
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (tests) => {
          this.availableTests = tests;
          this.loadTodayOrders();
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading tests', err);
        }
      });
  }

  loadTodayOrders(): void {
    this.loading = true;
    this.pathologyService.getTodayOrders()
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (orders) => {
          this.todayOrders = orders;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading today\'s orders', err);
        }
      });
  }

  onTestSearch(event: any): void {
    const val = event.target.value;
    const test = this.availableTests.find(t => `${t.name} (${t.code})` === val);
    if (test) {
      this.orderForm.patchValue({ testMasterId: test.id });
    } else {
      this.orderForm.patchValue({ testMasterId: null });
    }
    this.cdr.detectChanges();
  }

  onSubmit(): void {
    if (this.orderForm.valid) {
      this.loading = true;
      const { testSearch, ...formValue } = this.orderForm.value;
      const orderData: TestOrder = {
        ...formValue,
        status: 'PENDING'
      };

      this.pathologyService.createOrder(orderData)
        .pipe(finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: (newOrder) => {
            this.todayOrders.unshift(newOrder);
            this.orderForm.reset({
              orderDate: new Date().toISOString().split('T')[0],
              testMasterId: null
            });
            this.successMessage = `Order #${newOrder.orderNumber} created!`;
            setTimeout(() => {
              this.successMessage = '';
              this.cdr.detectChanges();
            }, 3000);
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error creating order', err);
          }
        });
    }
  }
}

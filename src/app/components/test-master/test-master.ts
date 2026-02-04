import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PathologyService } from '../../services/pathology.service';
import { TestMaster } from '../../models/pathology.models';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-test-master',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './test-master.html',
  styleUrl: './test-master.scss',
})
export class TestMasterComponent implements OnInit {
  testForm: FormGroup;
  tests: TestMaster[] = [];
  filteredTests: TestMaster[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private pathologyService: PathologyService,
    private cdr: ChangeDetectorRef
  ) {
    this.testForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]+$/)]],
      sampleType: ['', Validators.required],
      normalRange: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadTests();
  }

  loadTests(): void {
    this.loading = true;
    this.pathologyService.getAllTests()
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }))
      .subscribe({
        next: (data) => {
          this.tests = data;
          this.filterTests();
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading tests', err);
        }
      });
  }

  onSubmit(): void {
    if (this.testForm.valid) {
      this.loading = true;
      this.pathologyService.addTest(this.testForm.value)
        .pipe(finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        }))
        .subscribe({
          next: (newTest) => {
            this.tests.push(newTest);
            this.filterTests();
            this.testForm.reset({ price: 0 });
            this.successMessage = 'Test added successfully!';
            setTimeout(() => {
              this.successMessage = '';
              this.cdr.detectChanges();
            }, 3000);
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error adding test', err);
          }
        });
    }
  }

  onSearch(event: any): void {
    this.searchTerm = event.target.value;
    this.filterTests();
  }

  filterTests(): void {
    if (!this.searchTerm) {
      this.filteredTests = this.tests;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredTests = this.tests.filter(t =>
        t.name.toLowerCase().includes(term) ||
        t.code.toLowerCase().includes(term)
      );
    }
    this.cdr.detectChanges();
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';

@Component({
  selector: 'app-income-report-pharmacy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.pharmacy not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class IncomeReportPharmacyComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { pharmacyTotal: number | null; pharmacyWholeSaleTotal: number | null; pharmacyTotalCredit: number | null; pharmacyWholeSaleTotalCredit: number | null } = { pharmacyTotal: null, pharmacyWholeSaleTotal: null, pharmacyTotalCredit: null, pharmacyWholeSaleTotalCredit: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getPharmacyTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.pharmacyTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.pharmacyTotal', error); },
    });
    this.bookKeepingSummeryApi.getPharmacyWholeSaleTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.pharmacyWholeSaleTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.pharmacyWholeSaleTotal', error); },
    });
    this.bookKeepingSummeryApi.getPharmacyTotalCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.pharmacyTotalCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.pharmacyTotalCredit', error); },
    });
    this.bookKeepingSummeryApi.getPharmacyWholeSaleTotalCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.pharmacyWholeSaleTotalCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.pharmacyWholeSaleTotalCredit', error); },
    });
  }
}

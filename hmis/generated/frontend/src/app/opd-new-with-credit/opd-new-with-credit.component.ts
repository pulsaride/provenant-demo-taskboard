import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { BookKeepingSummeryBookKeepingSummeryRowsView } from '../api/models';

@Component({
  selector: 'app-opd-new-with-credit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.bookKeepingSummeryRows not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class OpdNewWithCreditComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; opdHospitalTotal: number | null; opdStaffTotal: number | null; bookKeepingSummeryRows: BookKeepingSummeryBookKeepingSummeryRowsView[] } = { fromDate: null, toDate: null, opdHospitalTotal: null, opdStaffTotal: null, bookKeepingSummeryRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getFromDate().subscribe({
      next: (value) => { this.bookKeepingSummery.fromDate = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.fromDate', error); },
    });
    this.bookKeepingSummeryApi.getToDate().subscribe({
      next: (value) => { this.bookKeepingSummery.toDate = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.toDate', error); },
    });
    this.bookKeepingSummeryApi.getOpdHospitalTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.opdHospitalTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdHospitalTotal', error); },
    });
    this.bookKeepingSummeryApi.getOpdStaffTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.opdStaffTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdStaffTotal', error); },
    });
    this.bookKeepingSummeryApi.getBookKeepingSummeryRows().subscribe({
      next: (value) => { this.bookKeepingSummery.bookKeepingSummeryRows = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.bookKeepingSummeryRows', error); },
    });
  }
}

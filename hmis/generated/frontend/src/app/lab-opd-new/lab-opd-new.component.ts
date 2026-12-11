import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { BookKeepingSummeryBookKeepingSummeryRowsView } from '../api/models';

@Component({
  selector: 'app-lab-opd-new',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.bookKeepingSummeryRows not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
    </form>
  `,
})
export class LabOpdNewComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { fromDate: string | null; toDate: string | null; countTotals: number | null; opdHospitalTotal: number | null; opdStaffTotal: number | null; opdRegentTotal: number | null; opdRegentTotalByPayMethod: number | null; opdRegentTotalWithCredit: number | null; bookKeepingSummeryRows: BookKeepingSummeryBookKeepingSummeryRowsView[] } = { fromDate: null, toDate: null, countTotals: null, opdHospitalTotal: null, opdStaffTotal: null, opdRegentTotal: null, opdRegentTotalByPayMethod: null, opdRegentTotalWithCredit: null, bookKeepingSummeryRows: [] };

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
    this.bookKeepingSummeryApi.getCountTotals().subscribe({
      next: (value) => { this.bookKeepingSummery.countTotals = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.countTotals', error); },
    });
    this.bookKeepingSummeryApi.getOpdHospitalTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.opdHospitalTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdHospitalTotal', error); },
    });
    this.bookKeepingSummeryApi.getOpdStaffTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.opdStaffTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdStaffTotal', error); },
    });
    this.bookKeepingSummeryApi.getOpdRegentTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.opdRegentTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdRegentTotal', error); },
    });
    this.bookKeepingSummeryApi.getOpdRegentTotalByPayMethod().subscribe({
      next: (value) => { this.bookKeepingSummery.opdRegentTotalByPayMethod = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdRegentTotalByPayMethod', error); },
    });
    this.bookKeepingSummeryApi.getOpdRegentTotalWithCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.opdRegentTotalWithCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdRegentTotalWithCredit', error); },
    });
    this.bookKeepingSummeryApi.getBookKeepingSummeryRows().subscribe({
      next: (value) => { this.bookKeepingSummery.bookKeepingSummeryRows = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.bookKeepingSummeryRows', error); },
    });
  }
}

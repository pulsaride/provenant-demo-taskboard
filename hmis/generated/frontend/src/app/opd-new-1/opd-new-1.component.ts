import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';
import { BookKeepingSummeryBookKeepingSummeryRowsCreditView } from '../api/models';

@Component({
  selector: 'app-opd-new-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.bookKeepingSummeryRowsCredit not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
    </form>
  `,
})
export class OpdNew1Component implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { opdHospitalTotalCredit: number | null; opdStaffTotalCredit: number | null; bookKeepingSummeryRowsCredit: BookKeepingSummeryBookKeepingSummeryRowsCreditView[] } = { opdHospitalTotalCredit: null, opdStaffTotalCredit: null, bookKeepingSummeryRowsCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getOpdHospitalTotalCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.opdHospitalTotalCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdHospitalTotalCredit', error); },
    });
    this.bookKeepingSummeryApi.getOpdStaffTotalCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.opdStaffTotalCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.opdStaffTotalCredit', error); },
    });
    this.bookKeepingSummeryApi.getBookKeepingSummeryRowsCredit().subscribe({
      next: (value) => { this.bookKeepingSummery.bookKeepingSummeryRowsCredit = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.bookKeepingSummeryRowsCredit', error); },
    });
  }
}

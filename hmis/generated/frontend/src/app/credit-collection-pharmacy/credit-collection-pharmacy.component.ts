import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';

@Component({
  selector: 'app-credit-collection-pharmacy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.creditCompanyCollectionsPharmacy not emitted: table_attributes_unsupported (columnGroup) -->
    </form>
  `,
})
export class CreditCollectionPharmacyComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { creditCompanyTotalPharmacy: number | null } = { creditCompanyTotalPharmacy: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getCreditCompanyTotalPharmacy().subscribe({
      next: (value) => { this.bookKeepingSummery.creditCompanyTotalPharmacy = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.creditCompanyTotalPharmacy', error); },
    });
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookKeepingSummeryApi } from '../api/book-keeping-summery.api';

@Component({
  selector: 'app-collecting-centre-collection',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to bookKeepingSummery.collectingCentreCollections not emitted: table_attributes_unsupported (columnGroup, sortBy) -->
    </form>
  `,
})
export class CollectingCentreCollectionComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookKeepingSummery: { collectingCentrePaymentTotal: number | null } = { collectingCentrePaymentTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bookKeepingSummeryApi: BookKeepingSummeryApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookKeepingSummeryApi.getCollectingCentrePaymentTotal().subscribe({
      next: (value) => { this.bookKeepingSummery.collectingCentrePaymentTotal = value;  },
      error: (error: unknown) => { console.error('bookKeepingSummery.collectingCentrePaymentTotal', error); },
    });
  }
}

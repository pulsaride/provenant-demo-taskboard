import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';
import { PharmacySaleReportControllerItemsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-list-grater-than-one-distributor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createItemListOneItemHasGreterThanOneDistributorOther()" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --></div>
      <br>
      <br>
      <br>
      <br>
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.items not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class PharmacyReportListGraterThanOneDistributorComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacySaleReportController: { items: PharmacySaleReportControllerItemsView[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySaleReportControllerApi.getItems().subscribe({
      next: (value) => { this.pharmacySaleReportController.items = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.items', error); },
    });
  }

  protected createItemListOneItemHasGreterThanOneDistributorOther(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleReportControllerApi.createItemListOneItemHasGreterThanOneDistributorOther().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createItemListOneItemHasGreterThanOneDistributorOther', error);
        this.submitting.set(false);
      },
    });
  }
}

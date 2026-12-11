import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PharmacyErrorCheckingApi } from '../api/pharmacy-error-checking.api';

@Component({
  selector: 'app-pharmacy-error-checking-date',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (placeholder) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (placeholder) -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyErrorChecking.billItems not emitted: endpoint_not_available -->
      <button type="button" routerLink="/pharmacy-error-checking-date-1">pharmacy-error-checking-date-1</button>
    </form>
  `,
})
export class PharmacyErrorCheckingDateComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyErrorChecking: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyErrorCheckingApi: PharmacyErrorCheckingApi,
  ) {}
  // TODO(nav): outcome "#{pharmacyErrorChecking.listPharmacyMovementByDateRangeOnlyStockChange() }" unresolved: action_expression_unsupported (source: src/main/webapp/pharmacy/pharmacy_error_checking_date.xhtml@3013)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyErrorCheckingApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyErrorChecking.fromDate = value; /* TODO(read): scalar_control_not_proven: pharmacyErrorChecking.fromDate */ },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.fromDate', error); },
    });
    this.pharmacyErrorCheckingApi.getToDate().subscribe({
      next: (value) => { this.pharmacyErrorChecking.toDate = value; /* TODO(read): scalar_control_not_proven: pharmacyErrorChecking.toDate */ },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.toDate', error); },
    });
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PharmacyErrorCheckingApi } from '../api/pharmacy-error-checking.api';

@Component({
  selector: 'app-pharmacy-error-checking',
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
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <!-- TODO(widget): p:dataTable bound to pharmacyErrorChecking.billItems not emitted: table_attributes_unsupported (column:sortBy, sortBy) -->
      <span>{{ displayValues.calculatedStock }}</span>
      <span>{{ displayValues.itemStock }}</span>
      <span>{{ displayValues.name }}</span>
      <button type="button" routerLink="/pharmacy-reprint-bill">pharmacy-reprint-bill</button>
    </form>
  `,
})
export class PharmacyErrorCheckingComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { calculatedStock: number; itemStock: number; name: string } = { calculatedStock: 0, itemStock: 0, name: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyErrorChecking: { calculatedStock: number | null } = { calculatedStock: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyErrorCheckingApi: PharmacyErrorCheckingApi,
  ) {}
  // TODO(nav): outcome "#{pharmacyErrorChecking.listPharmacyMovement() }" unresolved: action_expression_unsupported (source: src/main/webapp/pharmacy/pharmacy_error_checking.xhtml@2756)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyErrorCheckingApi.getCalculatedStock().subscribe({
      next: (value) => { this.pharmacyErrorChecking.calculatedStock = value;  },
      error: (error: unknown) => { console.error('pharmacyErrorChecking.calculatedStock', error); },
    });
  }
}

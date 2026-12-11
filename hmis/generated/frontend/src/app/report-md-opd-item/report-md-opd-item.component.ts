import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MdReportControllerApi } from '../api/md-report-controller.api';

@Component({
  selector: 'app-report-md-opd-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" (change)="ajax_fromDate_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" (change)="ajax_toDate_dateSelect()" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">Select Payment Method</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class -->
      <!-- TODO(widget): p:dataTable bound to mdReportController.itemWithFees not emitted: table_attributes_unsupported (columnGroup, filteredValue) -->
    </form>
  `,
})
export class ReportMdOpdItemComponent implements OnInit {
  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected mdReportController: { fromDate: string | null; toDate: string | null; paymentMethods: Record<string, string>[] } = { fromDate: null, toDate: null, paymentMethods: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly mdReportControllerApi: MdReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.mdReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdReportController.fromDate', error); },
    });
    this.mdReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdReportController.toDate', error); },
    });
    this.mdReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.mdReportController.paymentMethods = value;  },
      error: (error: unknown) => { console.error('mdReportController.paymentMethods', error); },
    });
    this.mdReportControllerApi.getPaymentMethods().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('mdReportController.paymentMethods items', error); },
    });
  }

  protected ajax_fromDate_dateSelect(): void {
    if (this.form.controls['fromDate'].invalid) {
      this.form.controls['fromDate'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdReportController.makeBillNull
  }

  protected ajax_toDate_dateSelect(): void {
    if (this.form.controls['toDate'].invalid) {
      this.form.controls['toDate'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdReportController.makeBillNull
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for mdReportController.makeBillNull
  }
}

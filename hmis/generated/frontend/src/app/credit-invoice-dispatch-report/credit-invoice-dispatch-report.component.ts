import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-credit-invoice-dispatch-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateCreditInvoiceDispatchReport()" data-legacy-body>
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
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven (inputStyleClass) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="settlementStatus" formControlName="settlementStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="settled">Settled</option>
        <option value="notSettled">Not Settled</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to settlementStatus not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="visitType" formControlName="visitType">
        <option value="Any">All</option>
        <option value="OP">OP</option>
        <option value="IP">IP</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to visitType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Types</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="discount" formControlName="discount">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to discount not reproduced: class, filter -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to reportsController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:rendered) -->
    </form>
  `,
})
export class CreditInvoiceDispatchReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    creditCompany: [''],
    settlementStatus: [''],
    visitType: [''],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    discount: [0],
  });


  protected reportsController: { fromDate: string | null; toDate: string | null; settlementStatus: string | null; visitType: string | null; discount: number | null } = { fromDate: null, toDate: null, settlementStatus: null, visitType: null, discount: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value; /* TODO(read): scalar_control_not_proven: reportsController.fromDate */ },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value; /* TODO(read): scalar_control_not_proven: reportsController.toDate */ },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
    this.reportsControllerApi.getSettlementStatus().subscribe({
      next: (value) => { this.reportsController.settlementStatus = value; if (value != null) { this.form.patchValue({ settlementStatus: value }); } },
      error: (error: unknown) => { console.error('reportsController.settlementStatus', error); },
    });
    this.reportsControllerApi.getVisitType().subscribe({
      next: (value) => { this.reportsController.visitType = value; if (value != null) { this.form.patchValue({ visitType: value }); } },
      error: (error: unknown) => { console.error('reportsController.visitType', error); },
    });
    this.reportsControllerApi.getDiscount().subscribe({
      next: (value) => { this.reportsController.discount = value; /* TODO(read): scalar_control_not_proven: reportsController.discount */ },
      error: (error: unknown) => { console.error('reportsController.discount', error); },
    });
  }

  protected generateCreditInvoiceDispatchReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: reportsController.generateCreditInvoiceDispatchReport
    // business logic not yet extracted for generateCreditInvoiceDispatchReport — see eir::uir's module docs
    console.warn("generateCreditInvoiceDispatchReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

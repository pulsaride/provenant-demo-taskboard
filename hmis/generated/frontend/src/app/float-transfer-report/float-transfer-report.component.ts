import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-float-transfer-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillFundTransferReport()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.fundTransferReportBills not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.fundTransferRequestReportBills not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton class=ui-button-primary me-2 event=action update=tabFloatTransfer) bound to financialTransactionController.fillFundTransferReport: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class FloatTransferReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getFromDate().subscribe({
      next: (value) => { this.financialTransactionController.fromDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.fromDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.fromDate', error); },
    });
    this.financialTransactionControllerApi.getToDate().subscribe({
      next: (value) => { this.financialTransactionController.toDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.toDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.toDate', error); },
    });
  }

  protected fillFundTransferReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: financialTransactionController.fillFundTransferReport
    // business logic not yet extracted for fillFundTransferReport — see eir::uir's module docs
    console.warn("fillFundTransferReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

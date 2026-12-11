import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IouBillControllerApi } from '../api/iou-bill-controller.api';

@Component({
  selector: 'app-iou-conversion-payment-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillIouConversionPaymentReport()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to reportFromDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:datePicker bound to reportToDate not emitted: widget_type_unproven (showTime) -->
      <!-- TODO(widget): p:autoComplete bound to reportUser not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <!-- TODO(widget): p:autoComplete bound to reportDepartment not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to iouBillController.reportIouConversionPayments not emitted: table_attributes_unsupported (column:rendered) -->
    </form>
  `,
})
export class IouConversionPaymentReportComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected iouBillController: { reportFromDate: string | null; reportToDate: string | null } = { reportFromDate: null, reportToDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly iouBillControllerApi: IouBillControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.iouBillControllerApi.getReportFromDate().subscribe({
      next: (value) => { this.iouBillController.reportFromDate = value; /* TODO(read): scalar_control_not_proven: iouBillController.reportFromDate */ },
      error: (error: unknown) => { console.error('iouBillController.reportFromDate', error); },
    });
    this.iouBillControllerApi.getReportToDate().subscribe({
      next: (value) => { this.iouBillController.reportToDate = value; /* TODO(read): scalar_control_not_proven: iouBillController.reportToDate */ },
      error: (error: unknown) => { console.error('iouBillController.reportToDate', error); },
    });
  }

  protected fillIouConversionPaymentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:reportFromDate:widget_type_unproven: iouBillController.fillIouConversionPaymentReport
    // business logic not yet extracted for fillIouConversionPaymentReport — see eir::uir's module docs
    console.warn("fillIouConversionPaymentReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

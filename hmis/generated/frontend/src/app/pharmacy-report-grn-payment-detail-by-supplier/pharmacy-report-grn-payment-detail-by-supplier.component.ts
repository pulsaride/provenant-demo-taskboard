import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportGRNPaymentTotalView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-grn-payment-detail-by-supplier',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createGrnPaymentTable()" data-legacy-body>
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="referenceInstitution" type="text" formControlName="referenceInstitution" />
      <button type="submit" [disabled]="submitting()">Fill</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentBill.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentCancell.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentReturn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.grnPaymentCancellReturn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <div>
        Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.GRNPaymentTotal; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.GRNPaymentTotal not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.GRNPaymentTotal not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class PharmacyReportGrnPaymentDetailBySupplierComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    referenceInstitution: [''],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; GRNPaymentTotal: CommonReportGRNPaymentTotalView[] } = { fromDate: null, toDate: null, GRNPaymentTotal: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReportApi.getFromDate().subscribe({
      next: (value) => { this.commonReport.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.fromDate', error); },
    });
    this.commonReportApi.getToDate().subscribe({
      next: (value) => { this.commonReport.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport.toDate', error); },
    });
    this.commonReportApi.getGRNPaymentTotal().subscribe({
      next: (value) => { this.commonReport.GRNPaymentTotal = value;  },
      error: (error: unknown) => { console.error('commonReport.GRNPaymentTotal', error); },
    });
  }

  protected createGrnPaymentTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createGrnPaymentTable
    // business logic not yet extracted for createGrnPaymentTable — see eir::uir's module docs
    console.warn("createGrnPaymentTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

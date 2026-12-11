import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportCashChequeSumAfterView, CommonReportCashChequeSumView, CommonReportCreditSlipSumAfterView, CommonReportCreditSlipSumView } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-cashier-detailed-by-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCashierTableByUser()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <div>
        Credit Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.creditSlipSum; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSum not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSum not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <label>Cash Summary</label>
      </div>
      <table>
        <tbody>
          @for (i of commonReport.cashChequeSum; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSum not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSum not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to commonReport.cashInBills.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashInBillsCancel.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashOutBills.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashOutBillsCancel.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cashAdjustmentBills.bills not emitted: table_attributes_unsupported (columnGroup) -->
      <div>
        Credit Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.creditSlipSumAfter; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSumAfter not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSumAfter not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        Credit Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.creditSlipSumAfter; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSumAfter not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.creditSlipSumAfter not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <label>Cash Summary</label>
      </div>
      <table>
        <tbody>
          @for (i of commonReport.cashChequeSumAfter; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSumAfter not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeSumAfter not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
    </form>
  `,
})
export class PharmacyReportCashierDetailedByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected cashierReportController: { toDate: string | null } = { toDate: null };

  protected commonReport: { fromDate: string | null; toDate: string | null; creditSlipSum: CommonReportCreditSlipSumView[]; cashChequeSum: CommonReportCashChequeSumView[]; creditSlipSumAfter: CommonReportCreditSlipSumAfterView[]; cashChequeSumAfter: CommonReportCashChequeSumAfterView[] } = { fromDate: null, toDate: null, creditSlipSum: [], cashChequeSum: [], creditSlipSumAfter: [], cashChequeSumAfter: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly cashierReportControllerApi: CashierReportControllerApi,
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
    this.cashierReportControllerApi.getToDate().subscribe({
      next: (value) => { this.cashierReportController.toDate = value;  },
      error: (error: unknown) => { console.error('cashierReportController.toDate', error); },
    });
    this.commonReportApi.getCreditSlipSum().subscribe({
      next: (value) => { this.commonReport.creditSlipSum = value;  },
      error: (error: unknown) => { console.error('commonReport.creditSlipSum', error); },
    });
    this.commonReportApi.getCashChequeSum().subscribe({
      next: (value) => { this.commonReport.cashChequeSum = value;  },
      error: (error: unknown) => { console.error('commonReport.cashChequeSum', error); },
    });
    this.commonReportApi.getCreditSlipSumAfter().subscribe({
      next: (value) => { this.commonReport.creditSlipSumAfter = value;  },
      error: (error: unknown) => { console.error('commonReport.creditSlipSumAfter', error); },
    });
    this.commonReportApi.getCashChequeSumAfter().subscribe({
      next: (value) => { this.commonReport.cashChequeSumAfter = value;  },
      error: (error: unknown) => { console.error('commonReport.cashChequeSumAfter', error); },
    });
  }

  protected createCashierTableByUser(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createCashierTableByUser
    // business logic not yet extracted for createCashierTableByUser — see eir::uir's module docs
    console.warn("createCashierTableByUser: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportCashChequeCreditSummeryView, CommonReportCashChequeSumAfterView, CommonReportCashChequeSumView, CommonReportCreditSlipSumAfterView, CommonReportCreditSlipSumView } from '../api/models';

@Component({
  selector: 'app-shift-end-summery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="createCashierTableByUser()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="createCashierTableByUserOnlyChannel()" [disabled]="submitting()">Only Channel</button>
      <button type="button" (click)="createCashierTableByUserOnlyCashier()" [disabled]="submitting()">Only Cashier</button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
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
      <table>
        <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (content_unproven) -->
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
      <table>
        <!-- TODO(widget): p:dataTable facet table:header not emitted: table_facet_not_carried (content_unproven) -->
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
      <div>
        <label>Summary</label>
      </div>
      <table>
        <tbody>
          @for (i of commonReport.cashChequeCreditSummery; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeCreditSummery not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.cashChequeCreditSummery not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.name }}</span>
      <label>From Date </label>
      <span>{{ displayValues.fromDate }}</span>
      <label>To Date</label>
      <span>{{ displayValues.toDate }}</span>
      <label>From Time </label>
      <span>{{ displayValues.fromDate }}</span>
      <label>To Time </label>
      <span>{{ displayValues.toDate }}</span>
    </form>
  `,
})
export class ShiftEndSummeryComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; creditSlipSum: CommonReportCreditSlipSumView[]; cashChequeSum: CommonReportCashChequeSumView[]; creditSlipSumAfter: CommonReportCreditSlipSumAfterView[]; cashChequeSumAfter: CommonReportCashChequeSumAfterView[]; cashChequeCreditSummery: CommonReportCashChequeCreditSummeryView[] } = { fromDate: null, toDate: null, creditSlipSum: [], cashChequeSum: [], creditSlipSumAfter: [], cashChequeSumAfter: [], cashChequeCreditSummery: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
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
    this.commonReportApi.getCashChequeCreditSummery().subscribe({
      next: (value) => { this.commonReport.cashChequeCreditSummery = value;  },
      error: (error: unknown) => { console.error('commonReport.cashChequeCreditSummery', error); },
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

  protected createCashierTableByUserOnlyChannel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createCashierTableByUserOnlyChannel
    // business logic not yet extracted for createCashierTableByUserOnlyChannel — see eir::uir's module docs
    console.warn("createCashierTableByUserOnlyChannel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createCashierTableByUserOnlyCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createCashierTableByUserOnlyCashier
    // business logic not yet extracted for createCashierTableByUserOnlyCashier — see eir::uir's module docs
    console.warn("createCashierTableByUserOnlyCashier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

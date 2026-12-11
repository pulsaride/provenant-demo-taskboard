import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CashierReportControllerApi } from '../api/cashier-report-controller.api';
import { CommonReportApi } from '../api/common-report.api';
import { CommonReportDataTableDataView } from '../api/models';

@Component({
  selector: 'app-report-institution-detailed-institution',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="recreteModal()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionBilledBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCancelledBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionRefundedBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionBilledBillsOwnPh.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCancelledBillsOwnPh.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionRefundedBillsOwnPh.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPaymentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPaymentCancelBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPettyPaymentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionPettyCancellBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCashRecieveBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionCashRecieveCancellBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionAgentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionAgentCancellBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionInwardPaymentBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.institutionInwardPaymentCancelBillsOwn.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <div>
        Summary
      </div>
      <table>
        <tbody>
          @for (i of commonReport.dataTableData; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.dataTableData not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.dataTableData not emitted: not_modelled_in_repeat -->
              </td>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <!-- TODO(ui_text): output_label_text_not_carried -->
      </div>
    </form>
  `,
})
export class ReportInstitutionDetailedInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected cashierReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  protected commonReport: { fromDate: string | null; toDate: string | null; dataTableData: CommonReportDataTableDataView[] } = { fromDate: null, toDate: null, dataTableData: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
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
    this.cashierReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.cashierReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('cashierReportController.fromDate', error); },
    });
    this.cashierReportControllerApi.getToDate().subscribe({
      next: (value) => { this.cashierReportController.toDate = value;  },
      error: (error: unknown) => { console.error('cashierReportController.toDate', error); },
    });
    this.commonReportApi.getDataTableData().subscribe({
      next: (value) => { this.commonReport.dataTableData = value;  },
      error: (error: unknown) => { console.error('commonReport.dataTableData', error); },
    });
  }

  protected recreteModal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.recreteModal().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreteModal', error);
        this.submitting.set(false);
      },
    });
  }
}

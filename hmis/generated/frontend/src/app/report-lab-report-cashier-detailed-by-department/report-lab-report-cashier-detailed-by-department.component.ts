import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { CommonReportCashChequeSumAfterView, CommonReportCashChequeSumView, CommonReportCreditSlipSumAfterView, CommonReportCreditSlipSumView } from '../api/models';

@Component({
  selector: 'app-report-lab-report-cashier-detailed-by-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createLabCashierSummeryReport()" data-legacy-body>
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
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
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
export class ReportLabReportCashierDetailedByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    department: [''],
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; creditSlipSum: CommonReportCreditSlipSumView[]; cashChequeSum: CommonReportCashChequeSumView[]; creditSlipSumAfter: CommonReportCreditSlipSumAfterView[]; cashChequeSumAfter: CommonReportCashChequeSumAfterView[] } = { fromDate: null, toDate: null, creditSlipSum: [], cashChequeSum: [], creditSlipSumAfter: [], cashChequeSumAfter: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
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
  }

  protected createLabCashierSummeryReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport.createLabCashierSummeryReport
    // business logic not yet extracted for createLabCashierSummeryReport — see eir::uir's module docs
    console.warn("createLabCashierSummeryReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected readonly suggestions_department = signal<readonly Record<string, string>[]>([]);
  protected readonly label_department = signal<string>('');

  protected suggest_department(text: string): void {
    this.label_department.set(text);
    this.form.get('department')?.setValue('');
    if (text.length < 1) {
      this.suggestions_department.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_department.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_department(suggestion: Record<string, string>): void {
    this.label_department.set(suggestion['label']);
    this.form.get('department')?.setValue(suggestion['value']);
    this.suggestions_department.set([]);
  }

  protected blur_department(): void {
    this.suggestions_department.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('department')?.value === '') {
      this.label_department.set('');
    }
  }
}

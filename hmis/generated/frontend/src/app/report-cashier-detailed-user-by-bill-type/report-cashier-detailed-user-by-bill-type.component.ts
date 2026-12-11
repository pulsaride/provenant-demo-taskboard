import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { CommonReportApi } from '../api/common-report.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { BillType, CommonReportBlankBillsView, CommonReportDataTableDataByType2View, CommonReportFillBillTypeBillsRequest } from '../api/models';

@Component({
  selector: 'app-report-cashier-detailed-user-by-bill-type',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillBillTypeBills()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDepartment" type="text" autocomplete="off" [value]="label_fromDepartment()" (input)="suggest_fromDepartment($any($event.target).value)" (blur)="blur_fromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_fromDepartment().length === 0">@for (suggestion of suggestions_fromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">Select Bill Type</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: class, validation_message:requiredMessage -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.refundedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.refundedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <table>
        <tbody>
          @for (b of commonReport.blankBills; track $index) {
            <tr>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <table>
        <tbody>
          @for (b of commonReport.blankBills; track $index) {
            <tr>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <table>
        <tbody>
          @for (b of commonReport.blankBills; track $index) {
            <tr>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <table>
        <tbody>
          @for (b of commonReport.blankBills; track $index) {
            <tr>
            </tr>
          }
        </tbody>
      </table>
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <table>
        <tbody>
          @for (b of commonReport.blankBills; track $index) {
            <tr>
            </tr>
          }
        </tbody>
      </table>
      <div>
        <label>Summary</label>
      </div>
      <table>
        <tbody>
          @for (i of commonReport.dataTableDataByType2; track $index) {
            <tr>
              <td>
      <!-- TODO(widget): element bound to commonReport.dataTableDataByType2 not emitted: not_modelled_in_repeat -->
              </td>
              <td>
      <!-- TODO(widget): element bound to commonReport.dataTableDataByType2 not emitted: not_modelled_in_repeat -->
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
export class ReportCashierDetailedUserByBillTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    fromDepartment: [''],
    toDepartment: [''],
    billType: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; billType: BillType | null; blankBills: CommonReportBlankBillsView[]; dataTableDataByType2: CommonReportDataTableDataByType2View[] } = { fromDate: null, toDate: null, billType: null, blankBills: [], dataTableDataByType2: [] };

  protected enumController: { cashFlowBillTypes: Record<string, string>[] } = { cashFlowBillTypes: [] };

  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReportApi: CommonReportApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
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
    this.commonReportApi.getBillType().subscribe({
      next: (value) => { this.commonReport.billType = value;  },
      error: (error: unknown) => { console.error('commonReport.billType', error); },
    });
    this.enumControllerApi.getCashFlowBillTypes().subscribe({
      next: (value) => { this.enumController.cashFlowBillTypes = value;  },
      error: (error: unknown) => { console.error('enumController.cashFlowBillTypes', error); },
    });
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value;  },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value;  },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.commonReportApi.getBlankBills().subscribe({
      next: (value) => { this.commonReport.blankBills = value;  },
      error: (error: unknown) => { console.error('commonReport.blankBills', error); },
    });
    this.commonReportApi.getDataTableDataByType2().subscribe({
      next: (value) => { this.commonReport.dataTableDataByType2 = value;  },
      error: (error: unknown) => { console.error('commonReport.dataTableDataByType2', error); },
    });
  }

  protected fillBillTypeBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { billType: this.form.getRawValue().billType, fromDate: this.form.getRawValue().fromDate, fromDepartment: this.form.getRawValue().fromDepartment, toDate: this.form.getRawValue().toDate, toDepartment: this.form.getRawValue().toDepartment } as unknown as CommonReportFillBillTypeBillsRequest;
    this.commonReportApi.fillBillTypeBills(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillBillTypeBills', error);
        this.submitting.set(false);
      },
    });
  }

  protected readonly suggestions_fromDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_fromDepartment = signal<string>('');

  protected suggest_fromDepartment(text: string): void {
    this.label_fromDepartment.set(text);
    this.form.get('fromDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_fromDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_fromDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_fromDepartment(suggestion: Record<string, string>): void {
    this.label_fromDepartment.set(suggestion['label']);
    this.form.get('fromDepartment')?.setValue(suggestion['value']);
    this.suggestions_fromDepartment.set([]);
  }

  protected blur_fromDepartment(): void {
    this.suggestions_fromDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('fromDepartment')?.value === '') {
      this.label_fromDepartment.set('');
    }
  }

  protected readonly suggestions_toDepartment = signal<readonly Record<string, string>[]>([]);
  protected readonly label_toDepartment = signal<string>('');

  protected suggest_toDepartment(text: string): void {
    this.label_toDepartment.set(text);
    this.form.get('toDepartment')?.setValue('');
    if (text.length < 1) {
      this.suggestions_toDepartment.set([]);
      return;
    }
    this.departmentControllerApi.getCompleteDept({ query: text }).subscribe({
      next: (list) => this.suggestions_toDepartment.set(list ?? []),
      error: (error: unknown) => console.error('completeDept', error),
    });
  }

  protected pick_toDepartment(suggestion: Record<string, string>): void {
    this.label_toDepartment.set(suggestion['label']);
    this.form.get('toDepartment')?.setValue(suggestion['value']);
    this.suggestions_toDepartment.set([]);
  }

  protected blur_toDepartment(): void {
    this.suggestions_toDepartment.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('toDepartment')?.value === '') {
      this.label_toDepartment.set('');
    }
  }
}

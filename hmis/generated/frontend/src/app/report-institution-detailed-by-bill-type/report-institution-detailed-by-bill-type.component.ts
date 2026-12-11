import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { CommonReportApi } from '../api/common-report.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BillType, CommonReportCreateTableByBillTypeRequest, CommonReportDataTableDataByType2View } from '../api/models';

@Component({
  selector: 'app-report-institution-detailed-by-bill-type',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createTableByBillType()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">Select Bill Type</option>
        @for (item of cashFlowBillTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: autoWidth, class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.refundedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.refundedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.billedBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to commonReport.cancellededBills.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered, columnGroup, sortBy) -->
      <div>
        Summary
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
export class ReportInstitutionDetailedByBillTypeComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly cashFlowBillTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; fromDate: string; toDate: string } = { name: '', fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected commonReport: { fromDate: string | null; toDate: string | null; billType: BillType | null; dataTableDataByType2: CommonReportDataTableDataByType2View[] } = { fromDate: null, toDate: null, billType: null, dataTableDataByType2: [] };

  protected enumController: { cashFlowBillTypes: Record<string, string>[] } = { cashFlowBillTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly commonReportApi: CommonReportApi,
    private readonly enumControllerApi: EnumControllerApi,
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
    this.commonReportApi.getDataTableDataByType2().subscribe({
      next: (value) => { this.commonReport.dataTableDataByType2 = value;  },
      error: (error: unknown) => { console.error('commonReport.dataTableDataByType2', error); },
    });
    this.enumControllerApi.getCashFlowBillTypes().subscribe({
      next: (value) => { this.cashFlowBillTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.cashFlowBillTypes items', error); },
    });
  }

  protected createTableByBillType(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { billType: this.form.getRawValue().billType, fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as CommonReportCreateTableByBillTypeRequest;
    this.commonReportApi.createTableByBillType(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createTableByBillType', error);
        this.submitting.set(false);
      },
    });
  }
}

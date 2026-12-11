import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { BillType, ReportsTransferFillFastMovingRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-fast-moving',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillFastMoving()" data-legacy-body>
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
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to billTypes not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.movementRecords not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.movementRecordsQty not emitted: table_attributes_unsupported (column:sortBy, columnGroup) -->
    </form>
  `,
})
export class PharmacyReportDepartmentFastMovingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected enumController: { pharmacyBillTypes3: BillType[] } = { pharmacyBillTypes3: [] };

  protected reportsTransfer: { billTypes: BillType[]; fromDate: string | null; toDate: string | null; stockPurchaseValue: number | null; stockSaleValue: number | null; valueOfQOH: number | null; qoh: number | null } = { billTypes: [], fromDate: null, toDate: null, stockPurchaseValue: null, stockSaleValue: null, valueOfQOH: null, qoh: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsTransferApi.getBillTypes().subscribe({
      next: (value) => { this.reportsTransfer.billTypes = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.billTypes', error); },
    });
    this.enumControllerApi.getPharmacyBillTypes3().subscribe({
      next: (value) => { this.enumController.pharmacyBillTypes3 = value;  },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypes3', error); },
    });
    this.reportsTransferApi.getFromDate().subscribe({
      next: (value) => { this.reportsTransfer.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.fromDate', error); },
    });
    this.reportsTransferApi.getToDate().subscribe({
      next: (value) => { this.reportsTransfer.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.toDate', error); },
    });
    this.reportsTransferApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsTransfer.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.stockPurchaseValue', error); },
    });
    this.reportsTransferApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsTransfer.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.stockSaleValue', error); },
    });
    this.reportsTransferApi.getValueOfQOH().subscribe({
      next: (value) => { this.reportsTransfer.valueOfQOH = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.valueOfQOH', error); },
    });
    this.reportsTransferApi.getQoh().subscribe({
      next: (value) => { this.reportsTransfer.qoh = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.qoh', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }

  protected fillFastMoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { department: this.form.getRawValue().department, fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as ReportsTransferFillFastMovingRequest;
    this.reportsTransferApi.fillFastMoving(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillFastMoving', error);
        this.submitting.set(false);
      },
    });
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

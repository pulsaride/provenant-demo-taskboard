import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';
import { PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-adjustment-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillDepartmentAdjustmentByBillItem()" data-legacy-body>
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
      <input id="fromDepartment" type="text" autocomplete="off" [value]="label_fromDepartment()" (input)="suggest_fromDepartment($any($event.target).value)" (blur)="blur_fromDepartment()" />
      <ul role="listbox" [hidden]="suggestions_fromDepartment().length === 0">@for (suggestion of suggestions_fromDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_fromDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <button type="submit" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyAdjustmentController.billItems not emitted: table_attributes_unsupported (column:class, column:headerText, column:rendered, column:sortBy) -->
    </form>
  `,
})
export class PharmacyReportAdjustmentBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDepartment: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacyAdjustmentController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_report_adjustment_bill_item.xhtml@2786)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyAdjustmentControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.fromDate', error); },
    });
    this.pharmacyAdjustmentControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.toDate', error); },
    });
  }

  protected fillDepartmentAdjustmentByBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, fromDepartment: this.form.getRawValue().fromDepartment, toDate: this.form.getRawValue().toDate } as unknown as PharmacyAdjustmentControllerFillDepartmentAdjustmentByBillItemRequest;
    this.pharmacyAdjustmentControllerApi.fillDepartmentAdjustmentByBillItem(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillDepartmentAdjustmentByBillItem', error);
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
}

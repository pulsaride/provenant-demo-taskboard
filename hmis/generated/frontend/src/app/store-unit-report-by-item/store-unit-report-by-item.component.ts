import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryControllerApi } from '../api/category-controller.api';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsTransferApi } from '../api/reports-transfer.api';
import { ReportsTransferFillItemCountsStoreRequest } from '../api/models';

@Component({
  selector: 'app-store-unit-report-by-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillItemCountsStore()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDepartment not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDepartment" type="text" autocomplete="off" [value]="label_toDepartment()" (input)="suggest_toDepartment($any($event.target).value)" (blur)="blur_toDepartment()" />
      <ul role="listbox" [hidden]="suggestions_toDepartment().length === 0">@for (suggestion of suggestions_toDepartment(); track suggestion['value']) {<li role="option" (mousedown)="pick_toDepartment(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to toDepartment not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="category" type="text" autocomplete="off" [value]="label_category()" (input)="suggest_category($any($event.target).value)" (blur)="blur_category()" />
      <ul role="listbox" [hidden]="suggestions_category().length === 0">@for (suggestion of suggestions_category(); track suggestion['value']) {<li role="option" (mousedown)="pick_category(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to category not reproduced: class, inputStyleClass -->
      <button type="submit" [disabled]="submitting()">Fill</button>
      <!-- TODO(widget): p:dataTable bound to reportsTransfer.itemCounts not emitted: endpoint_not_available -->
    </form>
  `,
})
export class StoreUnitReportByItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDepartment: [''],
    toDepartment: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    category: [''],
  });


  protected reportsTransfer: { fromDate: string | null; toDate: string | null; totalsValue: number | null; marginValue: number | null; netTotalValues: number | null } = { fromDate: null, toDate: null, totalsValue: null, marginValue: null, netTotalValues: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoryControllerApi: CategoryControllerApi,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsTransferApi: ReportsTransferApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsTransferApi.getFromDate().subscribe({
      next: (value) => { this.reportsTransfer.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.fromDate', error); },
    });
    this.reportsTransferApi.getToDate().subscribe({
      next: (value) => { this.reportsTransfer.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportsTransfer.toDate', error); },
    });
    this.reportsTransferApi.getTotalsValue().subscribe({
      next: (value) => { this.reportsTransfer.totalsValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.totalsValue', error); },
    });
    this.reportsTransferApi.getMarginValue().subscribe({
      next: (value) => { this.reportsTransfer.marginValue = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.marginValue', error); },
    });
    this.reportsTransferApi.getNetTotalValues().subscribe({
      next: (value) => { this.reportsTransfer.netTotalValues = value;  },
      error: (error: unknown) => { console.error('reportsTransfer.netTotalValues', error); },
    });
  }

  protected fillItemCountsStore(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { category: this.form.getRawValue().category, fromDate: this.form.getRawValue().fromDate, fromDepartment: this.form.getRawValue().fromDepartment, toDate: this.form.getRawValue().toDate, toDepartment: this.form.getRawValue().toDepartment } as unknown as ReportsTransferFillItemCountsStoreRequest;
    this.reportsTransferApi.fillItemCountsStore(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillItemCountsStore', error);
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

  protected readonly suggestions_category = signal<readonly Record<string, string>[]>([]);
  protected readonly label_category = signal<string>('');

  protected suggest_category(text: string): void {
    this.label_category.set(text);
    this.form.get('category')?.setValue('');
    if (text.length < 1) {
      this.suggestions_category.set([]);
      return;
    }
    this.categoryControllerApi.getCompleteConsumableAndAssetCategory({ query: text }).subscribe({
      next: (list) => this.suggestions_category.set(list ?? []),
      error: (error: unknown) => console.error('completeConsumableAndAssetCategory', error),
    });
  }

  protected pick_category(suggestion: Record<string, string>): void {
    this.label_category.set(suggestion['label']);
    this.form.get('category')?.setValue(suggestion['value']);
    this.suggestions_category.set([]);
  }

  protected blur_category(): void {
    this.suggestions_category.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('category')?.value === '') {
      this.label_category.set('');
    }
  }
}

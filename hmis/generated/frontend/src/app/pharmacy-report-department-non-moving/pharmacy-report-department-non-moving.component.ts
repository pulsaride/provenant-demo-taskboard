import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { BillType } from '../api/models';

@Component({
  selector: 'app-pharmacy-report-department-non-moving',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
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
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, inputStyleClass -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:selectCheckboxMenu bound to billTypes not emitted: widget_not_proven -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDateE" type="text" formControlName="fromDateE" />
      <!-- TODO(widget-attributes): attributes bound to fromDateE not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDateE" type="text" formControlName="toDateE" />
      <!-- TODO(widget-attributes): attributes bound to toDateE not reproduced: class, inputStyleClass, pattern -->
      <button type="button" (click)="fillThreeMonthsNonmoving()" [disabled]="submitting()">Three Months Nonmoving</button>
      <button type="button" (click)="fillSixMonthsNonmoving()" [disabled]="submitting()">Six Months Nonmoving</button>
      <button type="button" (click)="fillOneYearNonmoving()" [disabled]="submitting()">One Year Nonmoving</button>
      <button type="button" class="ui-button-success m-1" (click)="fillDepartmentNonmovingStocks()" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stocks not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
      <button type="button" routerLink="/pharmacy-report-department-non-moving-print">pharmacy-report-department-non-moving-print</button>
    </form>
  `,
})
export class PharmacyReportDepartmentNonMovingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    department: [''],
    fromDateE: [null as string | null],
    toDateE: [null as string | null],
  });


  protected enumController: { pharmacyBillTypes3: BillType[] } = { pharmacyBillTypes3: [] };

  protected reportsStock: { billTypes: BillType[]; fromDateE: string | null; toDateE: string | null } = { billTypes: [], fromDateE: null, toDateE: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockApi.getBillTypes().subscribe({
      next: (value) => { this.reportsStock.billTypes = value;  },
      error: (error: unknown) => { console.error('reportsStock.billTypes', error); },
    });
    this.enumControllerApi.getPharmacyBillTypes3().subscribe({
      next: (value) => { this.enumController.pharmacyBillTypes3 = value;  },
      error: (error: unknown) => { console.error('enumController.pharmacyBillTypes3', error); },
    });
    this.reportsStockApi.getFromDateE().subscribe({
      next: (value) => { this.reportsStock.fromDateE = value; if (value != null) { this.form.patchValue({ fromDateE: value }); } },
      error: (error: unknown) => { console.error('reportsStock.fromDateE', error); },
    });
    this.reportsStockApi.getToDateE().subscribe({
      next: (value) => { this.reportsStock.toDateE = value; if (value != null) { this.form.patchValue({ toDateE: value }); } },
      error: (error: unknown) => { console.error('reportsStock.toDateE', error); },
    });
  }

  protected fillThreeMonthsNonmoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStock.fillThreeMonthsNonmoving
    // business logic not yet extracted for fillThreeMonthsNonmoving — see eir::uir's module docs
    console.warn("fillThreeMonthsNonmoving: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillSixMonthsNonmoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStock.fillSixMonthsNonmoving
    // business logic not yet extracted for fillSixMonthsNonmoving — see eir::uir's module docs
    console.warn("fillSixMonthsNonmoving: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillOneYearNonmoving(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStock.fillOneYearNonmoving
    // business logic not yet extracted for fillOneYearNonmoving — see eir::uir's module docs
    console.warn("fillOneYearNonmoving: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDepartmentNonmovingStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: reportsStock.fillDepartmentNonmovingStocks
    // business logic not yet extracted for fillDepartmentNonmovingStocks — see eir::uir's module docs
    console.warn("fillDepartmentNonmovingStocks: business logic not yet extracted — see eir::uir's module docs");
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

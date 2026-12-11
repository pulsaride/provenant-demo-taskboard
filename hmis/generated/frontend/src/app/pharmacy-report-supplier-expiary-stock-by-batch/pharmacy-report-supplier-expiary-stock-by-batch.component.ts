import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { DepartmentControllerApi } from '../api/department-controller.api';
import { ReportsStockApi } from '../api/reports-stock.api';
import { SessionControllerApi } from '../api/session-controller.api';

@Component({
  selector: 'app-pharmacy-report-supplier-expiary-stock-by-batch',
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
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="department" type="text" autocomplete="off" [value]="label_department()" (input)="suggest_department($any($event.target).value)" (blur)="blur_department()" />
      <ul role="listbox" [hidden]="suggestions_department().length === 0">@for (suggestion of suggestions_department(); track suggestion['value']) {<li role="option" (mousedown)="pick_department(suggestion)">{{ suggestion['label'] }}</li>}</ul>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <button type="button" (click)="fillThreeMonthsExpiaryOfSupplier()" [disabled]="submitting()">List Three Months Expiry</button>
      <button type="button" (click)="fillSixMonthsExpiaryOfSupplier()" [disabled]="submitting()">List Six Months Expiry </button>
      <button type="button" (click)="fillOneYearExpiaryOfSupplier()" [disabled]="submitting()">List One Year Expiry</button>
      <button type="button" (click)="fillDistributorExpiryStocks()" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to reportsStock.stocks not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup) -->
      <button type="button" routerLink="/pharmacy-report-supplier-expiary-stock-by-batch-print" [queryParams]="conversation.carried()">pharmacy-report-supplier-expiary-stock-by-batch-print</button>
    </form>
  `,
})
export class PharmacyReportSupplierExpiaryStockByBatchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    department: [''],
    toDate: [null as string | null],
    institution: [''],
  });


  protected reportsStock: { fromDate: string | null; toDate: string | null; stockPurchaseValue: number | null; stockSaleValue: number | null } = { fromDate: null, toDate: null, stockPurchaseValue: null, stockSaleValue: null };

  protected sessionController: { currentDate: string | null } = { currentDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly departmentControllerApi: DepartmentControllerApi,
    private readonly reportsStockApi: ReportsStockApi,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsStockApi.getFromDate().subscribe({
      next: (value) => { this.reportsStock.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('reportsStock.fromDate', error); },
    });
    this.reportsStockApi.getToDate().subscribe({
      next: (value) => { this.reportsStock.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('reportsStock.toDate', error); },
    });
    this.reportsStockApi.getStockPurchaseValue().subscribe({
      next: (value) => { this.reportsStock.stockPurchaseValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockPurchaseValue', error); },
    });
    this.reportsStockApi.getStockSaleValue().subscribe({
      next: (value) => { this.reportsStock.stockSaleValue = value;  },
      error: (error: unknown) => { console.error('reportsStock.stockSaleValue', error); },
    });
    this.sessionControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.sessionController.currentDate = value;  },
      error: (error: unknown) => { console.error('sessionController.currentDate', error); },
    });
  }

  protected fillThreeMonthsExpiaryOfSupplier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: reportsStock.fillThreeMonthsExpiaryOfSupplier
    // business logic not yet extracted for fillThreeMonthsExpiaryOfSupplier — see eir::uir's module docs
    console.warn("fillThreeMonthsExpiaryOfSupplier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillSixMonthsExpiaryOfSupplier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: reportsStock.fillSixMonthsExpiaryOfSupplier
    // business logic not yet extracted for fillSixMonthsExpiaryOfSupplier — see eir::uir's module docs
    console.warn("fillSixMonthsExpiaryOfSupplier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillOneYearExpiaryOfSupplier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: reportsStock.fillOneYearExpiaryOfSupplier
    // business logic not yet extracted for fillOneYearExpiaryOfSupplier — see eir::uir's module docs
    console.warn("fillOneYearExpiaryOfSupplier: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillDistributorExpiryStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: reportsStock.fillDistributorExpiryStocks
    // business logic not yet extracted for fillDistributorExpiryStocks — see eir::uir's module docs
    console.warn("fillDistributorExpiryStocks: business logic not yet extracted — see eir::uir's module docs");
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

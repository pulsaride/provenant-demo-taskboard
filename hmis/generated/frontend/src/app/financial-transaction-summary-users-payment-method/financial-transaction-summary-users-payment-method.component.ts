import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-financial-transaction-summary-users-payment-method',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processAllFinancialTransactionalSummarybyUserPayment()" data-legacy-body>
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of departmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All</option>
        @for (item of paymentMethodsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, filter, filterMatchMode -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class FinancialTransactionSummaryUsersPaymentMethodComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null; departments: Record<string, string>[]; paymentMethod: PaymentMethod | null; totalBillCount: number | null; grossTotal: number | null; discount: number | null; netTotal: number | null } = { fromDate: null, toDate: null, departments: [], paymentMethod: null, totalBillCount: null, grossTotal: null, discount: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/analytics/all_bills" -> /all-bills; action method fillAllBills(path, path, path, path, path, literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/analytics/financial_transaction_summary_Users_PaymentMethod.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; /* TODO(read): scalar_control_not_proven: searchController.fromDate */ },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; /* TODO(read): scalar_control_not_proven: searchController.toDate */ },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getDepartments().subscribe({
      next: (value) => { this.searchController.departments = value;  },
      error: (error: unknown) => { console.error('searchController.departments', error); },
    });
    this.searchControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.searchController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('searchController.paymentMethod', error); },
    });
    this.searchControllerApi.getTotalBillCount().subscribe({
      next: (value) => { this.searchController.totalBillCount = value;  },
      error: (error: unknown) => { console.error('searchController.totalBillCount', error); },
    });
    this.searchControllerApi.getGrossTotal().subscribe({
      next: (value) => { this.searchController.grossTotal = value;  },
      error: (error: unknown) => { console.error('searchController.grossTotal', error); },
    });
    this.searchControllerApi.getDiscount().subscribe({
      next: (value) => { this.searchController.discount = value;  },
      error: (error: unknown) => { console.error('searchController.discount', error); },
    });
    this.searchControllerApi.getNetTotal().subscribe({
      next: (value) => { this.searchController.netTotal = value;  },
      error: (error: unknown) => { console.error('searchController.netTotal', error); },
    });
    this.searchControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('searchController.departments items', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  protected processAllFinancialTransactionalSummarybyUserPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.processAllFinancialTransactionalSummarybyUserPayment
    // business logic not yet extracted for processAllFinancialTransactionalSummarybyUserPayment — see eir::uir's module docs
    console.warn("processAllFinancialTransactionalSummarybyUserPayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

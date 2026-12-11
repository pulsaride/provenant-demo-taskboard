import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-financial-transaction-summary-payment-method',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="processAllFinancialTransactionalSummarybyPaymentMethod()" data-legacy-body>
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
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="department" formControlName="department">
        <option [ngValue]="null">Please select a Department</option>
        @for (item of departmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: table_attributes_unsupported (column:colspan, column:sortBy) -->
      <!-- TODO(p:ajax event= listener=#&#123;searchController.fillInstitutionInDepartment(searchController.institution)&#125; process=ins2 update=somDept) bound to institution: ajax_listener_unresolved -->
    </form>
  `,
})
export class FinancialTransactionSummaryPaymentMethodComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly departmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [''],
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected searchController: { fromDate: string | null; toDate: string | null; departments: Record<string, string>[]; cashTotal: number | null; cardTotal: number | null; slipTotal: number | null; chequeTotal: number | null; totalOfOtherPayments: number | null; totalPaying: number | null } = { fromDate: null, toDate: null, departments: [], cashTotal: null, cardTotal: null, slipTotal: null, chequeTotal: null, totalOfOtherPayments: null, totalPaying: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/analytics/all_bills" -> /all-bills; action method fillAllBills(path, path, path, path, path, path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/analytics/financial_transaction_summary_PaymentMethod.xhtml)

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
    this.searchControllerApi.getCashTotal().subscribe({
      next: (value) => { this.searchController.cashTotal = value;  },
      error: (error: unknown) => { console.error('searchController.cashTotal', error); },
    });
    this.searchControllerApi.getCardTotal().subscribe({
      next: (value) => { this.searchController.cardTotal = value;  },
      error: (error: unknown) => { console.error('searchController.cardTotal', error); },
    });
    this.searchControllerApi.getSlipTotal().subscribe({
      next: (value) => { this.searchController.slipTotal = value;  },
      error: (error: unknown) => { console.error('searchController.slipTotal', error); },
    });
    this.searchControllerApi.getChequeTotal().subscribe({
      next: (value) => { this.searchController.chequeTotal = value;  },
      error: (error: unknown) => { console.error('searchController.chequeTotal', error); },
    });
    this.searchControllerApi.getTotalOfOtherPayments().subscribe({
      next: (value) => { this.searchController.totalOfOtherPayments = value;  },
      error: (error: unknown) => { console.error('searchController.totalOfOtherPayments', error); },
    });
    this.searchControllerApi.getTotalPaying().subscribe({
      next: (value) => { this.searchController.totalPaying = value;  },
      error: (error: unknown) => { console.error('searchController.totalPaying', error); },
    });
    this.searchControllerApi.getDepartments().subscribe({
      next: (value) => { this.departmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('searchController.departments items', error); },
    });
  }

  protected processAllFinancialTransactionalSummarybyPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.processAllFinancialTransactionalSummarybyPaymentMethod
    // business logic not yet extracted for processAllFinancialTransactionalSummarybyPaymentMethod — see eir::uir's module docs
    console.warn("processAllFinancialTransactionalSummarybyPaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

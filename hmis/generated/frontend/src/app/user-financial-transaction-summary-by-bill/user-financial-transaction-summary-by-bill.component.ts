import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-user-financial-transaction-summary-by-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, showTime) -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="processUserFinancialTransactionalSummaryByPaymentMethod()" [disabled]="submitting()">Generate Summary by Payment Method</button>
      <button type="button" (click)="processUserFinancialTransactionalSummaryByBillForBillTypeAtomic()" [disabled]="submitting()">Generate Summary by Bill Type</button>
      <button type="button" (click)="processUserFinancialTransactionalSummarybyBillForPaymentMethodAndBillTypeAtomic()" [disabled]="submitting()">Generate Summary by Bill Type and Payment Method</button>
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: table_attributes_unsupported (column:colspan, column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to searchController.billSummaryRows not emitted: table_attributes_unsupported (column:sortBy) -->
    </form>
  `,
})
export class UserFinancialTransactionSummaryByBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected searchController: { fromDate: string | null; toDate: string | null; grossTotal: number | null; discount: number | null; netTotal: number | null; cashTotal: number | null; cardTotal: number | null; slipTotal: number | null; chequeTotal: number | null; totalOfOtherPayments: number | null; totalPaying: number | null } = { fromDate: null, toDate: null, grossTotal: null, discount: null, netTotal: null, cashTotal: null, cardTotal: null, slipTotal: null, chequeTotal: null, totalOfOtherPayments: null, totalPaying: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "/analytics/all_bills" -> /all-bills; action method fillAllBills(path, path, path, path, path, literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/analytics/user_financial_transaction_summary_by_bill.xhtml)
  // TODO(nav): outcome "/analytics/all_bills" -> /all-bills; action method fillAllBills(path, path, path, path, path, path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/analytics/user_financial_transaction_summary_by_bill.xhtml)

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
  }

  protected processUserFinancialTransactionalSummaryByPaymentMethod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.processUserFinancialTransactionalSummaryByPaymentMethod
    // business logic not yet extracted for processUserFinancialTransactionalSummaryByPaymentMethod — see eir::uir's module docs
    console.warn("processUserFinancialTransactionalSummaryByPaymentMethod: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processUserFinancialTransactionalSummaryByBillForBillTypeAtomic(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.processUserFinancialTransactionalSummaryByBillForBillTypeAtomic
    // business logic not yet extracted for processUserFinancialTransactionalSummaryByBillForBillTypeAtomic — see eir::uir's module docs
    console.warn("processUserFinancialTransactionalSummaryByBillForBillTypeAtomic: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processUserFinancialTransactionalSummarybyBillForPaymentMethodAndBillTypeAtomic(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: searchController.processUserFinancialTransactionalSummarybyBillForPaymentMethodAndBillTypeAtomic
    // business logic not yet extracted for processUserFinancialTransactionalSummarybyBillForPaymentMethodAndBillTypeAtomic — see eir::uir's module docs
    console.warn("processUserFinancialTransactionalSummarybyBillForPaymentMethodAndBillTypeAtomic: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

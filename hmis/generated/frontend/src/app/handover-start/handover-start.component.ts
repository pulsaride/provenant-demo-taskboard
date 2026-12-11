import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-start',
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
      <label>Staff*</label>
      <span>{{ displayValues.nameWithTitle }}</span>
      <label>Start</label>
      <span>{{ displayValues.createdAt }}</span>
      <label>Start Bill ID</label>
      <span>{{ displayValues.id }}</span>
      <label>Total Value</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Date*</label>
      <!-- TODO(widget): p:selectOneMenu bound to cashbookDate not emitted: converter_custom (converter) -->
      <label>Department</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="cashbookDepartment" formControlName="cashbookDepartment">
        <option [ngValue]="null">Select Department</option>
        @for (item of cashbookDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCash()" [disabled]="submitting()">Cash</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForCard()" [disabled]="submitting()">Card</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Voucher</button>
      <button type="button" (click)="navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher()" [disabled]="submitting()">Other</button>
      <button type="button" (click)="calculateHandingOverValues()" [disabled]="submitting()">Calculate Handing Over Values</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.handingOverPaymentMethodValues not emitted: endpoint_not_available -->
      <label class="font-weight-bold">Hand over to Staff</label>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="button" (click)="settleHandoverStartBill()" [disabled]="submitting()">Handover</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.paymentsFromShiftSratToNow not emitted: table_attributes_unsupported (column:rendered, column:selectionBox, selection) -->
    </form>
  `,
})
export class HandoverStartComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly cashbookDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; createdAt: string; id: number; netTotal: number } = { nameWithTitle: '', createdAt: '', id: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    cashbookDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected financialTransactionController: { cashbookDate: string | null; cashbookDates: string[]; cashbookDepartments: Record<string, string>[] } = { cashbookDate: null, cashbookDates: [], cashbookDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getCashbookDate().subscribe({
      next: (value) => { this.financialTransactionController.cashbookDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.cashbookDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.cashbookDate', error); },
    });
    this.financialTransactionControllerApi.getCashbookDates().subscribe({
      next: (value) => { this.financialTransactionController.cashbookDates = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.cashbookDates', error); },
    });
    this.financialTransactionControllerApi.getCashbookDepartments().subscribe({
      next: (value) => { this.financialTransactionController.cashbookDepartments = value;  },
      error: (error: unknown) => { console.error('financialTransactionController.cashbookDepartments', error); },
    });
    this.financialTransactionControllerApi.getCashbookDepartments().subscribe({
      next: (value) => { this.cashbookDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('financialTransactionController.cashbookDepartments items', error); },
    });
  }

  protected fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment
    // business logic not yet extracted for fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment — see eir::uir's module docs
    console.warn("fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForCash
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForCash — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForCash: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/handover_start.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForCard
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForCard — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForCard: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/handover_start.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher
    // business logic not yet extracted for navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher — see eir::uir's module docs
    console.warn("navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/cashier/handover_start.xhtml)
    this.submitting.set(false);
  }

  protected calculateHandingOverValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.calculateHandingOverValues
    // business logic not yet extracted for calculateHandingOverValues — see eir::uir's module docs
    console.warn("calculateHandingOverValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleHandoverStartBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleHandoverStartBill
    // business logic not yet extracted for settleHandoverStartBill — see eir::uir's module docs
    console.warn("settleHandoverStartBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/handover_start.xhtml)
    // TODO(nav): outcome "/cashier/handover_creation_print_summary?faces-redirect=true" -> /handover-creation-print-summary; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/handover_start.xhtml)
    this.submitting.set(false);
  }
}

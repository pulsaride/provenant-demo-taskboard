import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FinancialTransactionControllerApi } from '../api/financial-transaction-controller.api';

@Component({
  selector: 'app-handover-start-for-period',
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
      <!-- TODO(widget): p:datePicker bound to fromDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
      <!-- TODO(widget): p:datePicker bound to toDate not emitted: widget_type_unproven (inputStyleClass, maxdate, showButtonBar, showTime, timeInput) -->
      <button type="button" (click)="processToHandoverCreateBillForSelectedPeriod()" [disabled]="submitting()">Process </button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:badge bound to nameWithTitle not emitted: widget_not_proven -->
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <label>Shift End Bill ID</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Shift Ended At</label>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.total }}</span>
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cashValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cashHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cardValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cardHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="button" (click)="settleHandoverStartBill()" [disabled]="submitting()">&#160;&#160;Handover</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <button type="button" (click)="updateForPaymentHandoverSelectionAtCreate()" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:command bound to navigateToMarkShortagesForShiftForHandover not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.bundles not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.bundle.calculateTotalHandoverByDenominationQuantities()&#125; process=txtDenoQtyHandover update=:#&#123;p:resolveFirstComponentWithId(&#39;txtCashHandover&#39;,view).clientId&#125; txtDenoVal :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action onclick=return confirm(&#39;Are you sure you want to create a shortage bill?&#39;);) bound to financialTransactionController.navigateToMarkShortagesForShiftForHandover: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;detailsDialog&#39;).show();) bound to offset:24413: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open update=cashDetailsTable) bound to offset:25321: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HandoverStartForPeriodComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; deptId: string; createdAt: string; total: number } = { fromDate: '', toDate: '', deptId: '', createdAt: '', total: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected financialTransactionController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly financialTransactionControllerApi: FinancialTransactionControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method financialTransactionController.navigateToSelectPaymentsForHandoverCreate(path, literal): argument binding unproven, no call emitted (source: src/main/webapp/cashier/handover_start_for_period.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.financialTransactionControllerApi.getFromDate().subscribe({
      next: (value) => { this.financialTransactionController.fromDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.fromDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.fromDate', error); },
    });
    this.financialTransactionControllerApi.getToDate().subscribe({
      next: (value) => { this.financialTransactionController.toDate = value; /* TODO(read): scalar_control_not_proven: financialTransactionController.toDate */ },
      error: (error: unknown) => { console.error('financialTransactionController.toDate', error); },
    });
  }

  protected processToHandoverCreateBillForSelectedPeriod(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.processToHandoverCreateBillForSelectedPeriod
    // business logic not yet extracted for processToHandoverCreateBillForSelectedPeriod — see eir::uir's module docs
    console.warn("processToHandoverCreateBillForSelectedPeriod: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/handover_start_for_period.xhtml)
    // TODO(nav): outcome "/cashier/handover_creation_print_summary?faces-redirect=true" -> /handover-creation-print-summary; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/handover_start_for_period.xhtml)
    this.submitting.set(false);
  }

  protected updateForPaymentHandoverSelectionAtCreate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.updateForPaymentHandoverSelectionAtCreate
    // business logic not yet extracted for updateForPaymentHandoverSelectionAtCreate — see eir::uir's module docs
    console.warn("updateForPaymentHandoverSelectionAtCreate: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

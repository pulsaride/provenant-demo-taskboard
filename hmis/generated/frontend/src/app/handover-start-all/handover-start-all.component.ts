import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-handover-start-all',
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.deptId }}</span>
      <span>{{ displayValues.total }}</span>
      <span>{{ displayValues.handoverTotal }}</span>
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cashValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.denominatorValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cardValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.cardHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.onCallValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.onCallHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.multiplePaymentMethodsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.multiplePaymentMethodsHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.creditValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.creditHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffWelfareValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.staffWelfareHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.voucherValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.voucherHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.iouValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.iouHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.agentValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.agentHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.chequeValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.chequeHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.slipValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.slipHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientDepositValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientDepositHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientPointsValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.patientPointsHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.ewalletValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to financialTransactionController.bundle.ewalletHandoverValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:autoComplete bound to user not emitted: entity_converter_not_proven:force_selection_absent (scrollHeight) -->
      <button type="button" (click)="settleHandoverStartBill()" [disabled]="submitting()">&#160;&#160;Handover</button>
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.denominationTransactions not emitted: table_attributes_unsupported (column:title) -->
      <button type="button" (click)="updateForPaymentHandoverSelectionAtCreate()" [disabled]="submitting()">Update</button>
      <!-- TODO(widget): p:command bound to navigateToMarkShortagesForShiftForHandover not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to financialTransactionController.bundle.bundles not emitted: table_attributes_unsupported (column:class, column:rendered) -->
      <!-- TODO(p:ajax event=blur listener=#&#123;financialTransactionController.bundle.calculateTotalHandoverByDenominationQuantities()&#125; process=txtDenoQtyHandover update=:#&#123;p:resolveFirstComponentWithId(&#39;txtCashHandover&#39;,view).clientId&#125; txtDenoVal :#&#123;p:resolveFirstComponentWithId(&#39;tblCashier&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblAll&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblHandoverTotal&#39;,view).clientId&#125; :growl) bound to deno.denominationQty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=m-1 ui-button-danger event=action onclick=return confirm(&#39;Are you sure you want to create a shortage bill?&#39;);) bound to financialTransactionController.navigateToMarkShortagesForShiftForHandover: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= listener=#&#123;financialTransactionController.bundle.calculateTotalsBySelectedChildBundles()&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;txtCashHandover&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblCashier&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblHandoverTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblAll&#39;,view).clientId&#125;) bound to summary.selected: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= listener=#&#123;financialTransactionController.updateForPaymentHandoverSelectionAtCreate()&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;txtCashHandover&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblCashier&#39;,view).clientId&#125;) bound to summary.selectAllCashToHandover: ajax_owner_not_emitted -->
    </form>
  `,
})
export class HandoverStartAllComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; createdAt: string; deptId: string; total: number; handoverTotal: number } = { nameWithTitle: '', createdAt: '', deptId: '', total: 0, handoverTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
  // TODO(nav): outcome (none) unresolved: action_method_overloaded; action method financialTransactionController.navigateToSelectPaymentsForHandoverCreate(path, literal): argument binding unproven, no call emitted (source: src/main/webapp/cashier/handover_start_all.xhtml)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/handover_start_all.xhtml)

  protected settleHandoverStartBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: financialTransactionController.settleHandoverStartBill
    // business logic not yet extracted for settleHandoverStartBill — see eir::uir's module docs
    console.warn("settleHandoverStartBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/cashier/handover_start_all.xhtml)
    // TODO(nav): outcome "/cashier/handover_creation_print_summary?faces-redirect=true" -> /handover-creation-print-summary; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/cashier/handover_start_all.xhtml)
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

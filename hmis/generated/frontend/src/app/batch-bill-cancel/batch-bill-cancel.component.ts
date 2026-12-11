import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OpdBatchBillCancellationControllerApi } from '../api/opd-batch-bill-cancellation-controller.api';
import { OpdBatchBillCancellationControllerBatchBillView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-batch-bill-cancel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="comment" formControlName="comment">
          <option value="">Select or enter a comment</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to comment not reproduced: editable, filter, filterMatchMode, placeholder -->
        <button type="button" (click)="cancelPackageBatchBill()" [disabled]="submitting()">Cancel Package Bill</button>
        <button type="button" (click)="cancelOpdBatchBill()" [disabled]="submitting()">Cancel OPD Batch Bill</button>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Bill Type Atomic :</label>
        <span>{{ displayValues.billTypeAtomic }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
        <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
        <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): ui:repeat bound to opdBatchBillCancellationController.originalCardPayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBatchBillCancellationController.originalEWalletPayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBatchBillCancellationController.originalChequePayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBatchBillCancellationController.originalSlipPayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to opdBatchBillCancellationController.bills not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
        <button type="button" (click)="navigateToCollectingCenterBillingromMenu()" [disabled]="submitting()">New Collectiong Centre Bill</button>
      }
      <!-- TODO(p:ajax event=change listener=#&#123;opdBatchBillCancellationController.onPaymentMethodChangeForBatchCancellation()&#125; process=pay update=paymentDetails) bound to opdBatchBillCancellationController.paymentMethod: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBatchBillCancellationController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;payment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;) bound to opdBatchBillCancellationController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opdBatchBillCancellationController.calTotals()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;payment&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;paymentDetails&#39;,view).clientId&#125;) bound to opdBatchBillCancellationController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBatchBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBatchBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBatchBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBatchBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class BatchBillCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; billTypeAtomic: unknown; total: number; discount: number; netTotal: number } = { deptId: '', billTypeAtomic: null, total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForOpdBilling: Record<string, string>[] } = { paymentMethodsForOpdBilling: [] };

  protected opdBatchBillCancellationController: { comment: string | null; batchBill: OpdBatchBillCancellationControllerBatchBillView | null; paymentMethod: PaymentMethod | null } = { comment: null, batchBill: null, paymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdBatchBillCancellationControllerApi: OpdBatchBillCancellationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-batch-bill-cancel-xhtml');
    this.opdBatchBillCancellationControllerApi.getComment().subscribe({
      next: (value) => { this.opdBatchBillCancellationController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('opdBatchBillCancellationController.comment', error); },
    });
    this.opdBatchBillCancellationControllerApi.getBatchBill().subscribe({
      next: (value) => { this.opdBatchBillCancellationController.batchBill = value;  },
      error: (error: unknown) => { console.error('opdBatchBillCancellationController.batchBill', error); },
    });
    this.opdBatchBillCancellationControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.opdBatchBillCancellationController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('opdBatchBillCancellationController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForOpdBilling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForOpdBilling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForOpdBilling', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected cancelPackageBatchBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: opdBatchBillCancellationController.cancelPackageBatchBill
    // business logic not yet extracted for cancelPackageBatchBill — see eir::uir's module docs
    console.warn("cancelPackageBatchBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/batch_bill_cancel.xhtml)
    this.submitting.set(false);
  }

  protected cancelOpdBatchBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: opdBatchBillCancellationController.cancelOpdBatchBill
    // business logic not yet extracted for cancelOpdBatchBill — see eir::uir's module docs
    console.warn("cancelOpdBatchBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/batch_bill_cancel.xhtml)
    this.submitting.set(false);
  }

  protected navigateToCollectingCenterBillingromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: collectingCentreBillController.navigateToCollectingCenterBillingromMenu
    // business logic not yet extracted for navigateToCollectingCenterBillingromMenu — see eir::uir's module docs
    console.warn("navigateToCollectingCenterBillingromMenu: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/batch_bill_cancel.xhtml)
    this.submitting.set(false);
  }
}

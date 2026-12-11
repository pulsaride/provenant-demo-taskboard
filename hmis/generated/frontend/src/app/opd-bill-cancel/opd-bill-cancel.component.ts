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
import { OpdBillCancellationControllerApi } from '../api/opd-bill-cancellation-controller.api';
import { OpdBillCancellationControllerBillItemsView, OpdBillCancellationControllerBillView, OpdBillCancellationControllerCancelOpdBillRequest, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-opd-bill-cancel',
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
        <button type="button" (click)="cancelOpdBill()" [disabled]="submitting()">Cancel Bill</button>
        <!-- TODO(widget): p:selectOneMenu bound to paymentMethod not emitted: widget_attributes_unsupported (disabled) -->
      <!-- TODO(widget): ui:repeat bound to opdBillCancellationController.originalCardPayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBillCancellationController.originalEWalletPayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBillCancellationController.originalChequePayments not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to opdBillCancellationController.originalSlipPayments not emitted: endpoint_not_available -->
        <label>Bill No</label>
        <label>:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Total</label>
        <label>:</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount</label>
        <label>:</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total</label>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Item</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            @for (bip of opdBillCancellationController.billItems; track $index) {
              <tr>
                <td>
                </td>
                <td>
      <!-- TODO(widget): element bound to opdBillCancellationController.billItems not emitted: not_modelled_in_repeat -->
                </td>
                <td>
      <!-- TODO(widget): element bound to opdBillCancellationController.billItems not emitted: not_modelled_in_repeat -->
                </td>
              </tr>
            }
          </tbody>
        </table>
      <!-- TODO(widget): p:dataTable bound to opdBillCancellationController.billPayments not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToCollectingCenterBillingromMenu()" [disabled]="submitting()">New Collectiong Centre Bill</button>
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
      }
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillCancellationController.onPaymentMethodChange()&#125; onerror=console.log(&#39;AJAX ERROR: &#39; + xhr.status + &#39; - &#39; + xhr.statusText) onsuccess=console.log(&#39;AJAX SUCCESS: Payment method changed&#39;) process=cmbPs update=paymentDetails testPanel) bound to opdBillCancellationController.paymentMethod: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillCancellationController.onPaymentMethodChange()&#125; onerror=console.log(&#39;AJAX ERROR: &#39; + xhr.status + &#39; - &#39; + xhr.statusText) onsuccess=console.log(&#39;AJAX SUCCESS: Payment method changed&#39;) process=cmbPs update=paymentDetails testPanel) bound to opdBillCancellationController.paymentMethod: ajax_script_not_carried:onerror -->
      <!-- TODO(p:ajax event=change listener=#&#123;opdBillCancellationController.onPaymentMethodChange()&#125; onerror=console.log(&#39;AJAX ERROR: &#39; + xhr.status + &#39; - &#39; + xhr.statusText) onsuccess=console.log(&#39;AJAX SUCCESS: Payment method changed&#39;) process=cmbPs update=paymentDetails testPanel) bound to opdBillCancellationController.paymentMethod: ajax_script_not_carried:onsuccess -->
      <!-- TODO(f:ajax event= onerror=console.log(&#39;AJAX ERROR: &#39; + xhr.status + &#39; - &#39; + xhr.statusText) onsuccess=console.log(&#39;AJAX SUCCESS: Card data copied&#39;) process=&#64;this update=&#64;form) bound to opdBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event= onerror=console.log(&#39;AJAX ERROR: &#39; + xhr.status + &#39; - &#39; + xhr.statusText) onsuccess=console.log(&#39;AJAX SUCCESS: Card data copied&#39;) process=&#64;this update=&#64;form) bound to opdBillCancellationController.copyPaymentMethodData: ajax_script_not_carried:onerror -->
      <!-- TODO(f:ajax event= onerror=console.log(&#39;AJAX ERROR: &#39; + xhr.status + &#39; - &#39; + xhr.statusText) onsuccess=console.log(&#39;AJAX SUCCESS: Card data copied&#39;) process=&#64;this update=&#64;form) bound to opdBillCancellationController.copyPaymentMethodData: ajax_script_not_carried:onsuccess -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
      <!-- TODO(f:ajax event= process=&#64;this update=&#64;form) bound to opdBillCancellationController.copyPaymentMethodData: ajax_update_search_expression:&#64;form -->
    </form>
  `,
})
export class OpdBillCancelComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { deptId: string; total: number; discount: number; netTotal: number } = { deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForOpdBillCanceling: Record<string, string>[] } = { paymentMethodsForOpdBillCanceling: [] };

  protected opdBillCancellationController: { comment: string | null; paymentMethod: PaymentMethod | null; bill: OpdBillCancellationControllerBillView | null; billItems: OpdBillCancellationControllerBillItemsView[] } = { comment: null, paymentMethod: null, bill: null, billItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly opdBillCancellationControllerApi: OpdBillCancellationControllerApi,
  ) {}
  // TODO(nav): outcome "/opd/opd_bill_search?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/opd/bill_cancel.xhtml@2858)
  // TODO(nav): outcome "/opd/opd_bill_search?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/opd/bill_cancel.xhtml@59135)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-bill-cancel-xhtml');
    this.opdBillCancellationControllerApi.getComment().subscribe({
      next: (value) => { this.opdBillCancellationController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('opdBillCancellationController.comment', error); },
    });
    this.opdBillCancellationControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.opdBillCancellationController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('opdBillCancellationController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForOpdBillCanceling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForOpdBillCanceling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForOpdBillCanceling', error); },
    });
    this.opdBillCancellationControllerApi.getBill().subscribe({
      next: (value) => { this.opdBillCancellationController.bill = value;  },
      error: (error: unknown) => { console.error('opdBillCancellationController.bill', error); },
    });
    this.opdBillCancellationControllerApi.getBillItems().subscribe({
      next: (value) => { this.opdBillCancellationController.billItems = value;  },
      error: (error: unknown) => { console.error('opdBillCancellationController.billItems', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected cancelOpdBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: opdBillCancellationController.cancelOpdBill
    // business logic not yet extracted for cancelOpdBill — see eir::uir's module docs
    console.warn("cancelOpdBill: business logic not yet extracted — see eir::uir's module docs");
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
    // TODO(nav): every outcome of this action leads to /webapp-collecting-centre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/bill_cancel.xhtml)
    this.submitting.set(false);
  }
}

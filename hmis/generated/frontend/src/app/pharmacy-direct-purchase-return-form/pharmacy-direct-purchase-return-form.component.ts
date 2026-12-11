import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-pharmacy-direct-purchase-return-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToCreateDirectPurchaseReturn()" [disabled]="submitting()">List Purchases To Create a new Return</button>
      <button type="button" (click)="navigateToFinalizeDirectPurchaseReturn()" [disabled]="submitting()">List of Direct Purchase Returns to Finalize</button>
      <button type="button" (click)="navigateToApproveDirectPurchaseReturn()" [disabled]="submitting()">List of Direct Purchase Returns To Approve</button>
      <!-- TODO(widget): p:dataTable bound to directPurchaseReturnWorkflowController.billItems not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <button type="button" (click)="saveRequest()" [disabled]="submitting()">Save</button>
      <button type="button" (click)="finalizeRequest()" [disabled]="submitting()">Finalize</button>
      <button type="button" (click)="approve()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="cancelCurrentReturn()" [disabled]="submitting()">Cancel</button>
      <label>Supplier : </label>
      <span>{{ displayValues.name }}</span>
      <label>Return Amount : </label>
      <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:inputText bound to actualNetValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label>Net Value Adjustment : </label>
      <!-- TODO(widget): output bound to directPurchaseReturnWorkflowController.currentBill.billFinanceDetails.netValueAdjustment not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100" placeholder="Enter reason for returning these items..."></textarea>
      <label>Payment Method:</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select payment method</option>
        @for (item of paymentMethodsForGrnOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: validation_message:requiredMessage -->
      <!-- TODO(widget): f:setPropertyActionListener bound to originalDirectPurchase not emitted: widget_not_proven -->
      <label>Purchase Bill No :</label>
      <span>{{ displayValues.deptId }}</span>
      <label>Purchase Net Total :</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Purchase Date :</label>
      <span>{{ displayValues.invoiceDate }}</span>
      <label>Supplier :</label>
      <span>{{ displayValues.name }}</span>
      <button type="button" (click)="resetBillValues()" [disabled]="submitting()">New Return Request</button>
      <button type="button" (click)="navigateToCreateDirectPurchaseReturn()" [disabled]="submitting()">List Purchases To Create a new Return</button>
      <button type="button" (click)="navigateToFinalizeDirectPurchaseReturn()" [disabled]="submitting()">List of Direct Purchase Returns to Finalize</button>
      <button type="button" (click)="navigateToApproveDirectPurchaseReturn()" [disabled]="submitting()">List of Direct Purchase Returns To Approve</button>
      <dialog id="dlg_directPurchaseReturnConfigDialog">
        <header>Direct Purchase Return Receipt Printer Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Direct Purchase Return Receipt Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="directPurchaseReturnCustom1" class="ms-2">Custom Format 1</label>
                  <input id="directPurchaseReturnCustom1" type="checkbox" formControlName="directPurchaseReturnCustom1" />
                  <small class="form-text text-muted d-block">Custom Direct Purchase Return receipt template design 1</small>
                </div>
                <div class="mb-3">
                  <label for="directPurchaseReturnCustom2" class="ms-2">Custom Format 2</label>
                  <input id="directPurchaseReturnCustom2" type="checkbox" formControlName="directPurchaseReturnCustom2" />
                  <small class="form-text text-muted d-block">Custom Direct Purchase Return receipt template design 2</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="directPurchaseConfigMessages">
                  @for (message of facesMessages.list(); track $index) {
                    <div [class]="'ui-messages-' + message.severity.toLowerCase() + ' ui-corner-all'">
                      <ul><li><span [class]="'ui-messages-' + message.severity.toLowerCase() + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-messages-' + message.severity.toLowerCase() + '-detail'">{{ message.detail }}</span>}</li></ul>
                    </div>
                  }
                </div>
                <div class="d-flex justify-content-between align-items-center">
                  <div class="d-flex gap-2">
                    <button type="button" (click)="saveConfig()" [disabled]="submitting()">Apply &amp; Close</button>
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button type="button" (click)="hide_directPurchaseReturnConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="provenant_confirm" #confirmDialog>
        <header>{{ confirmHeader }}</header>
        <p>{{ confirmMessage }}</p>
        <button type="button" (click)="answerConfirm(confirmDialog, true)">Yes</button>
        <button type="button" (click)="answerConfirm(confirmDialog, false)">No</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-reprint-purchase">pharmacy-reprint-purchase</button>
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;historyPanel&#39;,view).clientId&#125;) bound to directPurchaseReturnWorkflowController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;directPurchaseReturnWorkflowController.onReturnRateChange(ph)&#125; process=&#64;this update=&#64;this txtLineReturnValue :#&#123;p:resolveFirstComponentWithId(&#39;panelReturnBillDetails&#39;,view).clientId&#125;) bound to ph.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;directPurchaseReturnWorkflowController.onReturningTotalQtyChange(ph)&#125; process=&#64;this update=txtLineReturnValue messages :#&#123;p:resolveFirstComponentWithId(&#39;panelReturnBillDetails&#39;,view).clientId&#125;) bound to ph.qty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;directPurchaseReturnWorkflowController.onReturningQtyChange(ph)&#125; process=&#64;this update=txtLineReturnValue :#&#123;p:resolveFirstComponentWithId(&#39;panelReturnBillDetails&#39;,view).clientId&#125; messages &#64;form) bound to ph.qty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;directPurchaseReturnWorkflowController.onReturningFreeQtyChange(ph)&#125; process=&#64;this update=txtLineReturnValue :#&#123;p:resolveFirstComponentWithId(&#39;panelReturnBillDetails&#39;,view).clientId&#125; messages &#64;form) bound to ph.billItemFinanceDetails.freeQuantity: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger ui-button-outlined event=action process=&#64;this update=itemList :#&#123;p:resolveFirstComponentWithId(&#39;panelReturnBillDetails&#39;,view).clientId&#125; messages) bound to directPurchaseReturnWorkflowController.deleteReturnItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;directPurchaseReturnWorkflowController.calculateNetValueAdjustment()&#125; process=&#64;this update=lblNetValueAdjustment) bound to directPurchaseReturnWorkflowController.currentBill.billFinanceDetails.actualNetValue: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=cmbPaymentMethod update=paymentMethodDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;directPurchaseReturnConfigDialog&#39;).show();) bound to offset:33540: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=directPurchaseReturnConfigForm) bound to offset:37694: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;directPurchaseReturnConfigDialog&#39;).hide(); return false;) bound to offset:41110: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;directPurchaseReturnConfigDialog&#39;).hide(); return false;) bound to offset:41110: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyDirectPurchaseReturnFormComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForGrnOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; netTotal: number; deptId: string; invoiceDate: string } = { name: '', netTotal: 0, deptId: '', invoiceDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    directPurchaseReturnCustom1: [false],
    directPurchaseReturnCustom2: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_form.xhtml@34040)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-direct-purchase-return-form-xhtml');
    this.enumControllerApi.getPaymentMethodsForGrn$2().subscribe({
      next: (value) => { this.paymentMethodsForGrnOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForGrn~2 items', error); },
    });
  }

  protected navigateToCreateDirectPurchaseReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.navigateToCreateDirectPurchaseReturn
    // business logic not yet extracted for navigateToCreateDirectPurchaseReturn — see eir::uir's module docs
    console.warn("navigateToCreateDirectPurchaseReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-return-request; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_form.xhtml)
    this.submitting.set(false);
  }

  protected navigateToFinalizeDirectPurchaseReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.navigateToFinalizeDirectPurchaseReturn
    // business logic not yet extracted for navigateToFinalizeDirectPurchaseReturn — see eir::uir's module docs
    console.warn("navigateToFinalizeDirectPurchaseReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-return-list-to-finalize; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_form.xhtml)
    this.submitting.set(false);
  }

  protected navigateToApproveDirectPurchaseReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.navigateToApproveDirectPurchaseReturn
    // business logic not yet extracted for navigateToApproveDirectPurchaseReturn — see eir::uir's module docs
    console.warn("navigateToApproveDirectPurchaseReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-direct-purchase-return-list-to-approve; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_form.xhtml)
    this.submitting.set(false);
  }

  protected saveRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.saveRequest
    // business logic not yet extracted for saveRequest — see eir::uir's module docs
    console.warn("saveRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected finalizeRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.finalizeRequest
    // business logic not yet extracted for finalizeRequest — see eir::uir's module docs
    console.warn("finalizeRequest: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected approve(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.approve
    // business logic not yet extracted for approve — see eir::uir's module docs
    console.warn("approve: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelCurrentReturn(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.cancelCurrentReturn
    // business logic not yet extracted for cancelCurrentReturn — see eir::uir's module docs
    console.warn("cancelCurrentReturn: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/pharmacy/pharmacy_direct_purchase_return_form.xhtml)
    this.submitting.set(false);
  }

  protected resetBillValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: directPurchaseReturnWorkflowController.resetBillValues
    // business logic not yet extracted for resetBillValues — see eir::uir's module docs
    console.warn("resetBillValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_directPurchaseReturnConfigDialog(): void {
    (document.getElementById('dlg_directPurchaseReturnConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_directPurchaseReturnConfigDialog(): void {
    (document.getElementById('dlg_directPurchaseReturnConfigDialog') as HTMLDialogElement | null)?.close();
  }

  protected confirmHeader = '';
  protected confirmMessage = '';
  private confirmed = '';

  /** Opens the confirmation of a command; Yes runs the command, No closes. */
  protected ask(dialog: HTMLDialogElement, header: string, message: string, command: string): void {
    this.confirmHeader = header;
    this.confirmMessage = message;
    this.confirmed = command;
    dialog.showModal();
  }

  protected answerConfirm(dialog: HTMLDialogElement, yes: boolean): void {
    dialog.close();
    const command = this.confirmed;
    this.confirmed = '';
    if (!yes) {
      return;
    }
    switch (command) {
      default:
        break;
    }
  }
}

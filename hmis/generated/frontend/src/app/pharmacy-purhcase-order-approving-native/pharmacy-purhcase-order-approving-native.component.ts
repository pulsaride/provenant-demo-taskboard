import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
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
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PurchaseOrderApprovingNativeSqlControllerApi } from '../api/purchase-order-approving-native-sql-controller.api';
import { PurchaseOrderApprovingNativeSqlControllerRequestedBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-purhcase-order-approving-native',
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
      <button type="button" (click)="approve()" [disabled]="submitting()">Approve</button>
      <button type="button" (click)="navigateToPurchaseOrderApprove()" [disabled]="submitting()">Back To PO List to Approve</button>
      <!-- TODO(widget): p:command bound to removeSelected not emitted: command_script_not_carried:onclick -->
      <!-- TODO(widget): p:dataTable bound to purchaseOrderApprovingNativeSqlController.billItems not emitted: table_attributes_unsupported (column:class, column:selectionBox, selection, selectionMode, sortBy) -->
      <span>{{ displayValues.name }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment method</option>
        @for (item of paymentMethodsForPoOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label class="form-label">Department Type</label>
      <span>{{ displayValues.departmentType }}</span>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditDuration" type="text" formControlName="creditDuration" />
      <!-- TODO(widget-attributes): attributes bound to creditDuration not reproduced: onfocus -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="consignment" type="checkbox" formControlName="consignment" />
      @if (form.get('consignment')?.value) {<label for="consignment">Yes</label>} @else {<label for="consignment">No</label>}
      <!-- TODO(widget-attributes): attributes bound to consignment not reproduced: class -->
      <label class="form-label mt-1">Request Comments</label>
      <span>{{ displayValues.comments }}</span>
      <label class="form-label mt-1">Approve Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="form-control"></textarea>
      <span>{{ displayValues.netTotal }}</span>
      <button type="button" (click)="prepareEmailDialog()" [disabled]="submitting()">Send Email</button>
      <!-- TODO(widget): call bound to purchaseOrderSmsController.prepareSmsDialog not emitted: endpoint_not_available -->
      <dialog id="dlg_emailDialog">
        <header>Send Purchase Order Email</header>
        <div class="p-3">
          <div class="mb-3">
            <label>Supplier: </label>
            <span>{{ displayValues.name }}</span>
          </div>
          <div class="mb-3">
            <label for="emailRecipient" class="form-label">Email Address:</label>
            <input id="emailRecipient" type="text" formControlName="emailRecipient" class="w-100" placeholder="Enter email address" />
            <!-- TODO(widget-attributes): attributes bound to emailRecipient not reproduced: validation_message:requiredMessage -->
          </div>
          <div class="d-flex justify-content-end gap-2">
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
            <button type="button" (click)="sendPurchaseOrderEmail()" [disabled]="submitting()">Send Email</button>
          </div>
        </div>
        <button type="button" (click)="hide_emailDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_purchaseOrderConfigDialog">
        <header>Purchase Order Approving Printer Configuration</header>
        <div class="row">
          <div class="col-md-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Purchase Order Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="a4custom1paper" class="ms-2">A4 Paper Custom Format 1</label>
                  <input id="a4custom1paper" type="checkbox" formControlName="a4custom1paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 1</small>
                </div>
                <div class="mb-3">
                  <label for="a4custom2paper" class="ms-2">A4 Paper Custom Format 2</label>
                  <input id="a4custom2paper" type="checkbox" formControlName="a4custom2paper" />
                  <small class="form-text text-muted d-block">A4 purchase order format - Custom 2</small>
                </div>
                <div class="mb-3">
                  <label for="letterPaper" class="ms-2">Letter Paper Format</label>
                  <input id="letterPaper" type="checkbox" formControlName="letterPaper" />
                  <small class="form-text text-muted d-block">Purchase order format - Letter Paper</small>
                </div>
                <div class="mb-3">
                  <label for="custom4paper" class="ms-2">Custom 4 Paper Format</label>
                  <input id="custom4paper" type="checkbox" formControlName="custom4paper" />
                  <small class="form-text text-muted d-block">Purchase order format - Custom 4 Paper</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="purchaseOrderConfigMessages">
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
        <button type="button" (click)="hide_purchaseOrderConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-purhcase-order-approving" [queryParams]="conversation.carried()">pharmacy-purhcase-order-approving</button>
      <button type="button" routerLink="/pharmacy-purhcase-order-list-to-approve-dto" [queryParams]="conversation.carried()">pharmacy-purhcase-order-list-to-approve-dto</button>
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;Remove all selected items? This action cannot be undone.&#39;); process=itemList &#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;itemList&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;po&#39;,view).clientId&#125;) bound to purchaseOrderApprovingNativeSqlController.removeSelected: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-icon-only mx-3 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to purchaseOrderApprovingNativeSqlController.displayItemDetails: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;purchaseOrderApprovingNativeSqlController.onEdit(bi)&#125; process=&#64;this price update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this :#&#123;p:resolveFirstComponentWithId(&#39;pageMessages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=focus listener=#&#123;purchaseOrderApprovingNativeSqlController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.quantity: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur listener=#&#123;purchaseOrderApprovingNativeSqlController.onEdit(bi)&#125; process=&#64;this price update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125; &#64;this :#&#123;p:resolveFirstComponentWithId(&#39;pageMessages&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.freeQuantity: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=focus listener=#&#123;purchaseOrderApprovingNativeSqlController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.freeQuantity: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;purchaseOrderApprovingNativeSqlController.onEdit(bi)&#125; process=&#64;this update=total :#&#123;p:resolveFirstComponentWithId(&#39;tot&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=focus listener=#&#123;purchaseOrderApprovingNativeSqlController.onFocus(bi)&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;tab&#39;,view).clientId&#125;) bound to bi.billItemFinanceDetails.lineGrossRate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action onclick=return confirm(&#39;Remove this item? This action cannot be undone.&#39;); process=itemList update=itemList :#&#123;p:resolveFirstComponentWithId(&#39;po&#39;,view).clientId&#125;) bound to purchaseOrderApprovingNativeSqlController.removeItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=po) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=duration) bound to paymentMethod: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;purchaseOrderConfigDialog&#39;).show();) bound to offset:19275: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;emailDialog&#39;).show(); update=emailDialogForm) bound to purchaseOrderApprovingNativeSqlController.prepareEmailDialog: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;poSmsDialog&#39;).show(); update=:poSmsDialogForm) bound to purchaseOrderSmsController.prepareSmsDialog: ajax_update_target_unresolved::poSmsDialogForm -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;poSmsDialog&#39;).show(); update=:poSmsDialogForm) bound to purchaseOrderSmsController.prepareSmsDialog: ajax_script_not_carried:oncomplete -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;emailDialog&#39;).hide();) bound to offset:23846: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;purchaseOrderConfigController.loadCurrentConfig&#125; update=purchaseOrderConfigForm) bound to offset:24636: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderConfigDialog&#39;).hide(); return false;) bound to offset:28834: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;purchaseOrderConfigDialog&#39;).hide(); return false;) bound to offset:28834: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyPurhcaseOrderApprovingNativeComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPoOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; departmentType: unknown; comments: string; netTotal: number } = { name: '', departmentType: null, comments: '', netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditDuration: [0],
    consignment: [false],
    comments: [''],
    emailRecipient: ['', [Validators.required]],
    a4custom1paper: [false],
    a4custom2paper: [false],
    letterPaper: [false],
    custom4paper: [false],
  });


  protected enumController: { paymentMethodsForPo: Record<string, string>[] } = { paymentMethodsForPo: [] };

  protected purchaseOrderApprovingNativeSqlController: { requestedBill: PurchaseOrderApprovingNativeSqlControllerRequestedBillView | null; emailRecipient: string | null } = { requestedBill: null, emailRecipient: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly purchaseOrderApprovingNativeSqlControllerApi: PurchaseOrderApprovingNativeSqlControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_purhcase_order_approving_native.xhtml@19670)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-purhcase-order-approving-native-xhtml');
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPo = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo', error); },
    });
    this.purchaseOrderApprovingNativeSqlControllerApi.getRequestedBill().subscribe({
      next: (value) => { this.purchaseOrderApprovingNativeSqlController.requestedBill = value;  },
      error: (error: unknown) => { console.error('purchaseOrderApprovingNativeSqlController.requestedBill', error); },
    });
    this.purchaseOrderApprovingNativeSqlControllerApi.getEmailRecipient().subscribe({
      next: (value) => { this.purchaseOrderApprovingNativeSqlController.emailRecipient = value; if (value != null) { this.form.patchValue({ emailRecipient: value }); } },
      error: (error: unknown) => { console.error('purchaseOrderApprovingNativeSqlController.emailRecipient', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPo().subscribe({
      next: (value) => { this.paymentMethodsForPoOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPo items', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected approve(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderApprovingNativeSqlController.approve
    // business logic not yet extracted for approve — see eir::uir's module docs
    console.warn("approve: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPurchaseOrderApprove(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: searchController.navigateToPurchaseOrderApprove
    // business logic not yet extracted for navigateToPurchaseOrderApprove — see eir::uir's module docs
    console.warn("navigateToPurchaseOrderApprove: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-purhcase-order-list-to-approve-dto; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_purhcase_order_approving_native.xhtml)
    this.submitting.set(false);
  }

  protected prepareEmailDialog(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: purchaseOrderApprovingNativeSqlController.prepareEmailDialog
    // business logic not yet extracted for prepareEmailDialog — see eir::uir's module docs
    console.warn("prepareEmailDialog: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected sendPurchaseOrderEmail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body: string = this.form.getRawValue().emailRecipient;
    this.purchaseOrderApprovingNativeSqlControllerApi.sendPurchaseOrderEmail(body).subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('sendPurchaseOrderEmail', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: purchaseOrderConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_emailDialog(): void {
    (document.getElementById('dlg_emailDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_emailDialog(): void {
    (document.getElementById('dlg_emailDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_purchaseOrderConfigDialog(): void {
    (document.getElementById('dlg_purchaseOrderConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_purchaseOrderConfigDialog(): void {
    (document.getElementById('dlg_purchaseOrderConfigDialog') as HTMLDialogElement | null)?.close();
  }
}

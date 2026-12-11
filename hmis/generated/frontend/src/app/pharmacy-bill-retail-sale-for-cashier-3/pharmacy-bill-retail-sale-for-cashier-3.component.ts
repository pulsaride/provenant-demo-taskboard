import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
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
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmacySaleForCashierController3Api } from '../api/pharmacy-sale-for-cashier-controller3.api';
import { SessionControllerApi } from '../api/session-controller.api';
import { PaymentMethod, PharmacySaleForCashierController3BillItemView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-retail-sale-for-cashier-3',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <div class="ui-growl ui-widget" id="panelErrorMsg">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToManagePharmacyTokens()" [disabled]="submitting()">navigateToManagePharmacyTokens</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 1</button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 2</button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 3</button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 4</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="counter" formControlName="counter">
        <option [ngValue]="null">Any</option>
        @for (item of loggableSubDepartmentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="settlePreBillAndNavigateToPrint()" [disabled]="submitting()">Settle Bill At Cashier</button>
      <button type="button" (click)="showItemDetailsForSelectedStock()" [disabled]="submitting()">showItemDetailsForSelectedStock</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <label>Medicines/Devices</label>
      <!-- TODO(widget): p:autoComplete bound to stockDto not emitted: entity_converter_not_proven:source_shape (accesskey, converter, maxResults, queryDelay, scrollHeight) -->
      <label>Quantity</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="intQty" type="text" formControlName="intQty" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to intQty not reproduced: accesskey, autocomplete, onfocus -->
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <label>Rate</label>
      <label>:</label>
      <span>{{ displayValues.netRate }}</span>
      <label>Value</label>
      <label>:</label>
      <span>{{ displayValues.netValue }}</span>
      <button type="button" (click)="divideAllQuantitiesByHalf()" [disabled]="submitting()">divideAllQuantitiesByHalf</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(widget): p:command bound to multiplyAllQuantitiesByTwo not emitted: command_script_not_carried:onclick -->
      <button type="button" (click)="removeSelectedBillItems()" [disabled]="submitting()">Remove Selected</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleForCashierController3.preBill.billItems not emitted: table_attributes_unsupported (editable, selection, selectionMode, sortBy) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
        <option [ngValue]="null">Select</option>
        @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, filter, filterMatchMode -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme" (change)="ajax_paymentScheme_change()">
        <option [ngValue]="null">No Discount Scheme</option>
        @for (item of paymentSchemesForPharmacyOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="departmentType" formControlName="departmentType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of availableDepartmentTypesForPharmacyTransactionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to departmentType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" placeholder="Credit Company (type at least 2 letters to search)" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: class, inputStyleClass -->
      <label class="form-label m-1">Staff Member</label>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): output bound to pharmacySaleForCashierController3.toStaff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacySaleForCashierController3.toStaff.staffCode not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacySaleForCashierController3.toStaff.annualWelfareQualified not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacySaleForCashierController3.toStaff.annualWelfareUtilized not emitted: endpoint_not_available -->
      <label class="m-1">Referring Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <label class="m-1">Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100 m-1"></textarea>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Tendered</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashPaid" type="text" formControlName="cashPaid" />
      <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: accesskey, autocomplete -->
      <label>Balance </label>
      <span>{{ displayValues.balance }}</span>
      <!-- TODO(p:commandButton class=ui-button-info ui-button-sm event=action) bound to pharmacySaleForCashierController3.toPharmacyRetailSaleForCashier: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning float-end event=action process=&#64;this acStock) bound to pharmacySaleForCashierController3.showItemDetailsForSelectedStock: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=focus process=acStock) bound to pharmacySaleForCashierController3.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleForCashierController3.handleSelect&#125; update=txtQty txtRate focusQty) bound to pharmacySaleForCashierController3.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=query process=acStock) bound to pharmacySaleForCashierController3.stockDto: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacySaleForCashierController3.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;cmdDiscountScheme&#39;,view).clientId&#125; update=txtRate txtVal) bound to intQty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacySaleForCashierController3.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;cmdDiscountScheme&#39;,view).clientId&#125; update=txtRate txtVal) bound to intQty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a class=w-100 ui-button-success event=action process=&#64;this acStock txtQty selDepartmentType :#&#123;p:resolveFirstComponentWithId(&#39;cmdDiscountScheme&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtVal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; txtRate txtQty acStock focusItem selDepartmentType :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125;) bound to pharmacySaleForCashierController3.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-sm event=action process=&#64;this tblBillItem update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125;) bound to pharmacySaleForCashierController3.divideAllQuantitiesByHalf: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-sm event=action onclick=if (!confirm(&#39;Are you sure you want to double ALL item quantities?&#39;)) return false; process=&#64;this tblBillItem update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125;) bound to pharmacySaleForCashierController3.multiplyAllQuantitiesByTwo: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=&#64;this tblBillItem :#&#123;p:resolveFirstComponentWithId(&#39;cmdDiscountScheme&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;txtVal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; txtRate txtQty acStock focusItem :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125;) bound to pharmacySaleForCashierController3.removeSelectedBillItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=showDetails update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to offset:25869: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary ui-button-sm event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125;) bound to pharmacySaleForCashierController3.divideQuantityByHalf: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacySaleForCashierController3.quantityInTableChangeEvent(bi)&#125; process=&#64;this update=gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125;) bound to bi.qty: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info ui-button-sm event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelErrorMsg&#39;,view).clientId&#125;) bound to pharmacySaleForCashierController3.multiplyQuantityByTwo: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=acStock) bound to departmentType: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleForCashierController3.changeListener()&#125; process=&#64;this update=pBillDetails) bound to toInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event= process=&#64;this update=staffWelfareDetails pBillDetails) bound to pharmacySaleForCashierController3.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=total dis netTotal paid update=balance netTotal) bound to pharmacySaleForCashierController3.preBill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid update=balance netTotal) bound to cashPaid: ajax_process_target_unresolved:total -->
    </form>
  `,
})
export class PharmacyBillRetailSaleForCashier3Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly loggableSubDepartmentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForPharmacyOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<DepartmentType>); not extracted yet
  protected readonly availableDepartmentTypesForPharmacyTransactionsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netRate: number; netValue: number; total: number; discount: number; netTotal: number; balance: number } = { netRate: 0, netValue: 0, total: 0, discount: 0, netTotal: 0, balance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    counter: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    intQty: [0],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    departmentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [''],
    comment: [''],
    cashPaid: [0],
  });


  protected paymentSchemeController: { paymentSchemesForPharmacy: Record<string, string>[] } = { paymentSchemesForPharmacy: [] };

  protected pharmacySaleForCashierController3: { billItem: PharmacySaleForCashierController3BillItemView | null; paymentMethod: PaymentMethod | null; comment: string | null; cashPaid: number | null; balance: number | null } = { billItem: null, paymentMethod: null, comment: null, cashPaid: null, balance: null };

  protected sessionController: { loggableSubDepartments: Record<string, string>[] } = { loggableSubDepartments: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmacySaleForCashierController3Api: PharmacySaleForCashierController3Api,
    private readonly sessionControllerApi: SessionControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml@701)
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-retail-sale-for-cashier-3-xhtml');
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.sessionController.loggableSubDepartments = value;  },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments', error); },
    });
    this.pharmacySaleForCashierController3Api.getBillItem().subscribe({
      next: (value) => { this.pharmacySaleForCashierController3.billItem = value;  },
      error: (error: unknown) => { console.error('pharmacySaleForCashierController3.billItem', error); },
    });
    this.pharmacySaleForCashierController3Api.getPaymentMethod().subscribe({
      next: (value) => { this.pharmacySaleForCashierController3.paymentMethod = value;  },
      error: (error: unknown) => { console.error('pharmacySaleForCashierController3.paymentMethod', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForPharmacy = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy', error); },
    });
    this.pharmacySaleForCashierController3Api.getComment().subscribe({
      next: (value) => { this.pharmacySaleForCashierController3.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleForCashierController3.comment', error); },
    });
    this.pharmacySaleForCashierController3Api.getCashPaid().subscribe({
      next: (value) => { this.pharmacySaleForCashierController3.cashPaid = value; /* TODO(read): scalar_control_not_proven: pharmacySaleForCashierController3.cashPaid */ },
      error: (error: unknown) => { console.error('pharmacySaleForCashierController3.cashPaid', error); },
    });
    this.pharmacySaleForCashierController3Api.getBalance().subscribe({
      next: (value) => { this.pharmacySaleForCashierController3.balance = value;  },
      error: (error: unknown) => { console.error('pharmacySaleForCashierController3.balance', error); },
    });
    this.sessionControllerApi.getLoggableSubDepartments().subscribe({
      next: (value) => { this.loggableSubDepartmentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('sessionController.loggableSubDepartments items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$1().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~1 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemesForPharmacyOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy items', error); },
    });
  }

  protected navigateToManagePharmacyTokens(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: tokenController.navigateToManagePharmacyTokens
    // business logic not yet extracted for navigateToManagePharmacyTokens — see eir::uir's module docs
    console.warn("navigateToManagePharmacyTokens: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-tokens; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    this.submitting.set(false);
  }

  protected toPharmacyRetailSaleForCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController.toPharmacyRetailSaleForCashier
    // business logic not yet extracted for toPharmacyRetailSaleForCashier — see eir::uir's module docs
    console.warn("toPharmacyRetailSaleForCashier: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_1?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-1; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_2?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-2; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_3?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-3; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier?faces-redirect=true" -> /retail-sale-for-cashier; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier_1?faces-redirect=true" -> /retail-sale-for-cashier-1; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier_2?faces-redirect=true" -> /retail-sale-for-cashier-2; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier_3?faces-redirect=true" -> /retail-sale-for-cashier-3; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    this.submitting.set(false);
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController3.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settlePreBillAndNavigateToPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController3.settlePreBillAndNavigateToPrint
    // business logic not yet extracted for settlePreBillAndNavigateToPrint — see eir::uir's module docs
    console.warn("settlePreBillAndNavigateToPrint: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_bill_retail_sale_for_cashier_3.xhtml)
    this.submitting.set(false);
  }

  protected showItemDetailsForSelectedStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController3.showItemDetailsForSelectedStock
    // business logic not yet extracted for showItemDetailsForSelectedStock — see eir::uir's module docs
    console.warn("showItemDetailsForSelectedStock: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController3.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected divideAllQuantitiesByHalf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController3.divideAllQuantitiesByHalf
    // business logic not yet extracted for divideAllQuantitiesByHalf — see eir::uir's module docs
    console.warn("divideAllQuantitiesByHalf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected removeSelectedBillItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleForCashierController3.removeSelectedBillItems
    // business logic not yet extracted for removeSelectedBillItems — see eir::uir's module docs
    console.warn("removeSelectedBillItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacySaleForCashierController3.changeListener
  }

  protected ajax_paymentScheme_change(): void {
    if (this.form.controls['paymentScheme'].invalid) {
      this.form.controls['paymentScheme'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacySaleForCashierController3.changeListener
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { CreditCompanyControllerApi } from '../api/credit-company-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { NavigationControllerApi } from '../api/navigation-controller.api';
import { OpticianSaleControllerApi } from '../api/optician-sale-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { CreditCompanyControllerPrepareAddRequest, OpticianSaleControllerBillItemView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-retail-sale',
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
      <div class="ui-growl ui-widget" id="panelError">
        @for (message of facesMessages.list(); track $index) {
          <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
            <div class="ui-growl-item">
              <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
            </div>
          </div>
        }
      </div>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="settleBillWithPay()" [disabled]="submitting()">Settle</button>
      <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:source_shape (accesskey, maxResults, queryDelay, scrollHeight) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="strComment" type="text" formControlName="strComment" (blur)="ajax_strComment_blur()" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to strComment not reproduced: accesskey, autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="intQty" type="text" formControlName="intQty" class="w-100 m-1" />
      <!-- TODO(widget-attributes): attributes bound to intQty not reproduced: accesskey, autocomplete, onfocus -->
      <!-- TODO(widget): p:inputText bound to rate not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <label class="w-100 m-1">&#160;&#160;&#160;</label>
      <button type="button" (click)="addBillItem()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to opticianSaleController.preBill.billItems not emitted: table_attributes_unsupported (ajax, editable, sortBy) -->
      <!-- TODO(widget): p:dataTable bound to opticianSaleController.replaceableStocks not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        @for (item of itemsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toInstitution" type="text" formControlName="toInstitution" placeholder="Company (Type at least 4 letters to search)" />
      <!-- TODO(widget-attributes): attributes bound to toInstitution not reproduced: class, inputStyleClass -->
      <button type="button" (click)="navigateToCreditCompany()" [disabled]="submitting()">(+)</button>
      <button type="button" (click)="prepareAdd()" [disabled]="submitting()">(+)</button>
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to toStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentScheme" formControlName="paymentScheme">
        <option [ngValue]="null">Discount Scheme</option>
        @for (item of paymentSchemesForPharmacyOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class -->
      <label>Referring Doctor</label>
      <!-- TODO(widget): p:autoComplete bound to referredBy not emitted: entity_converter_not_proven:source_shape -->
      <label>Comments</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comment" formControlName="comment" class="w-100 mx-4"></textarea>
      <label>Total</label>
      <span>{{ displayValues.total }}</span>
      <label>Discount</label>
      <span>{{ displayValues.discount }}</span>
      <label>Net Total</label>
      <span>{{ displayValues.netTotal }}</span>
      <label>Tendered</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="cashPaid" type="text" formControlName="cashPaid" class="mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: accesskey, autocomplete, onfocus -->
      <label>Balance</label>
      <span>{{ displayValues.balance }}</span>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <label class="m-2">Paper Type</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
        <option [ngValue]="null">Please Select Paper Type</option>
        @for (item of paperTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opticianSaleController.handleSelect&#125; process=&#64;this update=txtVal txtRate) bound to opticianSaleController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;opticianSaleController.calculateBillItemListner&#125; process=&#64;this update=txtVal) bound to intQty: ajax_listener_event_parameter -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;opticianSaleController.calculateBillItemListner&#125; process=&#64;this update=txtVal) bound to opticianSaleController.billItem.rate: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton accesskey=a class=m-1 event=action process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; txtRate txtQty acStock txtComments :#&#123;p:resolveFirstComponentWithId(&#39;tabI&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125;) bound to opticianSaleController.addBillItem: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;opticianSaleController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opticianSaleController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;opticianSaleController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opticianSaleController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action oncomplete=PF(&#39;dlg&#39;).show(); process=showDetails update=#&#123;p:resolveFirstComponentWithId(&#39;panDoc&#39;,view).clientId&#125;) bound to offset:15930: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-danger event=action process=btnDelete update=tblBillItem) bound to opticianSaleController.removeBillItem: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;opticianSaleController.makeStockAsBillItemStock()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acStock&#39;,view).clientId&#125;) bound to opticianSaleController.replaceableStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;opticianSaleController.makeStockAsBillItemStock()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acStock&#39;,view).clientId&#125;) bound to opticianSaleController.replaceableStocks: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;opticianSaleController.changeListener()&#125; process=&#64;this cmbPs cmbPs2 update=pBillDetails panelPaymentDetails) bound to paymentMethod: ajax_process_search_expression:&#64;this cmbPs cmbPs2 -->
      <!-- TODO(p:ajax event=change listener=#&#123;opticianSaleController.changeListener()&#125; process=&#64;this pay  update=pBillDetails panelPaymentDetails) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;opticianSaleController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to toInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opticianSaleController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opticianSaleController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;opticianSaleController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to opticianSaleController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;opticianSaleController.changeListener()&#125; process=&#64;this pay  update=pBillDetails panelPaymentDetails) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
      <!-- TODO(p:ajax event=blur process=total dis netTotal paid update=balance netTotal) bound to opticianSaleController.preBill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid update=balance netTotal) bound to cashPaid: ajax_process_target_unresolved:total -->
    </form>
  `,
})
export class RetailSaleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentSchemesForPharmacyOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number; balance: number } = { total: 0, discount: 0, netTotal: 0, balance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    strComment: [''],
    intQty: [0],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [''],
    comment: [''],
    cashPaid: [0],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected opticianSaleController: { strComment: string | null; billItem: OpticianSaleControllerBillItemView | null; paymentMethod: PaymentMethod | null; comment: string | null; cashPaid: number | null; balance: number | null } = { strComment: null, billItem: null, paymentMethod: null, comment: null, cashPaid: null, balance: null };

  protected paymentSchemeController: { items: Record<string, string>[]; paymentSchemesForPharmacy: Record<string, string>[] } = { items: [], paymentSchemesForPharmacy: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly creditCompanyControllerApi: CreditCompanyControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly opticianSaleControllerApi: OpticianSaleControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_bill_retail_sale" unresolved: target_view_not_captured (source: src/main/webapp/optician/retail_sale.xhtml@1240)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/optician/retail_sale.xhtml@54404)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/optician/retail_sale.xhtml@54760)
  // TODO(nav): outcome "pharmacy_bill_retail_sale" unresolved: target_view_not_captured (source: src/main/webapp/optician/retail_sale.xhtml@55449)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-optician-retail-sale-xhtml');
    this.opticianSaleControllerApi.getStrComment().subscribe({
      next: (value) => { this.opticianSaleController.strComment = value; if (value != null) { this.form.patchValue({ strComment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opticianSaleController.strComment', error); },
    });
    this.opticianSaleControllerApi.getBillItem().subscribe({
      next: (value) => { this.opticianSaleController.billItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opticianSaleController.billItem', error); },
    });
    this.opticianSaleControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.opticianSaleController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opticianSaleController.paymentMethod', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForPharmacy = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy', error); },
    });
    this.opticianSaleControllerApi.getComment().subscribe({
      next: (value) => { this.opticianSaleController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opticianSaleController.comment', error); },
    });
    this.opticianSaleControllerApi.getCashPaid().subscribe({
      next: (value) => { this.opticianSaleController.cashPaid = value; /* TODO(read): scalar_control_not_proven: opticianSaleController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opticianSaleController.cashPaid', error); },
    });
    this.opticianSaleControllerApi.getBalance().subscribe({
      next: (value) => { this.opticianSaleController.balance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('opticianSaleController.balance', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$1().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~1 items', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemesForPharmacyOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForPharmacyBillingOptions(), (item) => item.value);
    this.defaultFirstOption('paymentScheme', this.itemsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianSaleController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBillWithPay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianSaleController.settleBillWithPay
    // business logic not yet extracted for settleBillWithPay — see eir::uir's module docs
    console.warn("settleBillWithPay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opticianSaleController.addBillItem
    // business logic not yet extracted for addBillItem — see eir::uir's module docs
    console.warn("addBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.navigationControllerApi.navigateToCreditCompany().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected prepareAdd(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: creditCompanyController.prepareAdd
    // business logic not yet extracted for prepareAdd — see eir::uir's module docs
    console.warn("prepareAdd: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_strComment_blur(): void {
    if (this.form.controls['strComment'].invalid) {
      this.form.controls['strComment'].markAsTouched();
      return;
    }
  }
}

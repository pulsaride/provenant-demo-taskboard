import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmacySaleWithoutStockControllerApi } from '../api/pharmacy-sale-without-stock-controller.api';
import { CreditCompanyControllerPrepareAddRequest, PaymentMethod, PharmacySaleWithoutStockControllerBillItemView } from '../api/models';

@Component({
  selector: 'app-pharmacy-sale-without-stock',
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
        <span>{{ displayValues.errorMessage }}</span>
        <label class="form-label">Medicines/Devices</label>
        <!-- TODO(widget): p:autoComplete bound to stock not emitted: entity_converter_not_proven:force_selection_absent (accesskey, queryDelay) -->
        <label class="form-label">Quantity</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="intQty" type="text" formControlName="intQty" class="w-100 form-control" />
        <!-- TODO(widget-attributes): attributes bound to intQty not reproduced: accesskey, autocomplete -->
        <label class="form-label">Add</label>
        <button type="button" (click)="addBillItemNew()" [disabled]="submitting()">Add</button>
        <label class="form-label">Rate</label>
        <!-- TODO(widget): p:inputText bound to netRate not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <label class="form-label">Value</label>
        <!-- TODO(widget): p:inputText bound to netValue not emitted: converter_number_unsupported (child:f:convertNumber) -->
      <!-- TODO(widget): p:dataTable bound to pharmacySaleWithoutStockController.preBill.billItems not emitted: table_attributes_unsupported (ajax, editable, sortBy) -->
        <label>Total</label>
        <label>:</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount</label>
        <label>:</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total</label>
        <label>:</label>
        <span>{{ displayValues.netTotal }}</span>
        <label>Tendered</label>
        <label>:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="cashPaid" type="text" formControlName="cashPaid" />
        <!-- TODO(widget-attributes): attributes bound to cashPaid not reproduced: accesskey, autocomplete -->
        <label>Balance</label>
        <label>:</label>
        <span>{{ displayValues.balance }}</span>
        <button type="button" (click)="settleBillWithPay()" [disabled]="submitting()">settleBillWithPay</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToPharmacySaleWithoutStocks()" [disabled]="submitting()">New without Stock Bill</button>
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateToPharmacySaleWithoutStocks()" [disabled]="submitting()">New Bill</button>
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
      }
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleWithoutStockController.handleSelect&#125; update=txtQty txtRate focusQty) bound to pharmacySaleWithoutStockController.stock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacySaleWithoutStockController.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs2&#39;,view).clientId&#125; update=txtRate txtVal) bound to intQty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:ajax event=blur listener=#&#123;pharmacySaleWithoutStockController.calculateBillItemListner&#125; process=acStock txtQty :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs2&#39;,view).clientId&#125; update=txtRate txtVal) bound to intQty: ajax_process_target_unresolved:acStock -->
      <!-- TODO(p:commandButton accesskey=a class=ui-button-success event=action process=&#64;this txtQty :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;cmbPs2&#39;,view).clientId&#125; update=:#&#123;p:resolveFirstComponentWithId(&#39;netTotal&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;dis&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;total&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;tblBillItem&#39;,view).clientId&#125; txtRate txtQty acStock focusItem :#&#123;p:resolveFirstComponentWithId(&#39;panelError&#39;,view).clientId&#125;) bound to pharmacySaleWithoutStockController.addBillItemNew: ajax_attribute_unsupported:accesskey -->
      <!-- TODO(p:ajax event=rowEdit listener=#&#123;pharmacySaleWithoutStockController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to pharmacySaleWithoutStockController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowEditCancel listener=#&#123;pharmacySaleWithoutStockController.onEdit&#125; update=&#64;this gros :#&#123;p:resolveFirstComponentWithId(&#39;pBillDetails&#39;,view).clientId&#125;) bound to pharmacySaleWithoutStockController.preBill.billItems: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=total dis netTotal paid update=balance netTotal) bound to pharmacySaleWithoutStockController.preBill.discount: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=blur process=total dis netTotal paid update=balance netTotal) bound to cashPaid: ajax_process_target_unresolved:total -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacySaleWithoutStockController.listnerForPaymentMethodChange()&#125; process=&#64;this cmbPs cmbPaymentScheme update=panelBillDetails panelPaymentDetails) bound to paymentMethod: ajax_process_search_expression:&#64;this cmbPs cmbPaymentScheme -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacySaleWithoutStockController.listnerForPaymentMethodChange()&#125; process=&#64;this pay  update=panelBillDetails panelPaymentDetails) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;pharmacySaleWithoutStockController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125;) bound to toInstitution: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleWithoutStockController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125;) bound to pharmacySaleWithoutStockController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;pharmacySaleWithoutStockController.calTotal()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;panelBillDetails&#39;,view).clientId&#125;) bound to pharmacySaleWithoutStockController.toStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacySaleWithoutStockController.listnerForPaymentMethodChange()&#125; process=&#64;this pay  update=panelBillDetails panelPaymentDetails) bound to paymentScheme: ajax_process_search_expression:&#64;this pay -->
    </form>
  `,
})
export class PharmacySaleWithoutStockComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentSchemesForPharmacyOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { errorMessage: string; total: number; discount: number; netTotal: number; balance: number } = { errorMessage: '', total: 0, discount: 0, netTotal: 0, balance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    intQty: [0],
    cashPaid: [0],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    toInstitution: [''],
    comment: [''],
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected paymentSchemeController: { items: Record<string, string>[]; paymentSchemesForPharmacy: Record<string, string>[] } = { items: [], paymentSchemesForPharmacy: [] };

  protected pharmacySaleWithoutStockController: { errorMessage: string | null; billItem: PharmacySaleWithoutStockControllerBillItemView | null; cashPaid: number | null; balance: number | null; paymentMethod: PaymentMethod | null; comment: string | null } = { errorMessage: null, billItem: null, cashPaid: null, balance: null, paymentMethod: null, comment: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly creditCompanyControllerApi: CreditCompanyControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly navigationControllerApi: NavigationControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmacySaleWithoutStockControllerApi: PharmacySaleWithoutStockControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_sale_without_stock.xhtml@39709)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/pharmacy_sale_without_stock.xhtml@40034)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-sale-without-stock-xhtml');
    this.pharmacySaleWithoutStockControllerApi.getErrorMessage().subscribe({
      next: (value) => { this.pharmacySaleWithoutStockController.errorMessage = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySaleWithoutStockController.errorMessage', error); },
    });
    this.pharmacySaleWithoutStockControllerApi.getBillItem().subscribe({
      next: (value) => { this.pharmacySaleWithoutStockController.billItem = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySaleWithoutStockController.billItem', error); },
    });
    this.pharmacySaleWithoutStockControllerApi.getCashPaid().subscribe({
      next: (value) => { this.pharmacySaleWithoutStockController.cashPaid = value; /* TODO(read): scalar_control_not_proven: pharmacySaleWithoutStockController.cashPaid */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySaleWithoutStockController.cashPaid', error); },
    });
    this.pharmacySaleWithoutStockControllerApi.getBalance().subscribe({
      next: (value) => { this.pharmacySaleWithoutStockController.balance = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySaleWithoutStockController.balance', error); },
    });
    this.pharmacySaleWithoutStockControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.pharmacySaleWithoutStockController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySaleWithoutStockController.paymentMethod', error); },
    });
    this.paymentSchemeControllerApi.getItems().subscribe({
      next: (value) => { this.paymentSchemeController.items = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForPharmacy = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy', error); },
    });
    this.pharmacySaleWithoutStockControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacySaleWithoutStockController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('pharmacySaleWithoutStockController.comment', error); },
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

  protected addBillItemNew(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleWithoutStockController.addBillItemNew
    // business logic not yet extracted for addBillItemNew — see eir::uir's module docs
    console.warn("addBillItemNew: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBillWithPay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleWithoutStockController.settleBillWithPay
    // business logic not yet extracted for settleBillWithPay — see eir::uir's module docs
    console.warn("settleBillWithPay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToPharmacySaleWithoutStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleWithoutStockController.navigateToPharmacySaleWithoutStocks
    // business logic not yet extracted for navigateToPharmacySaleWithoutStocks — see eir::uir's module docs
    console.warn("navigateToPharmacySaleWithoutStocks: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-sale-without-stock; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_sale_without_stock.xhtml)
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
        void this.router.navigateByUrl('/credit-company');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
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
}

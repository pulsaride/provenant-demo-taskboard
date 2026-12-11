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
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentSchemeControllerApi } from '../api/payment-scheme-controller.api';
import { PharmacyPreSettleControllerApi } from '../api/pharmacy-pre-settle-controller.api';
import { PharmacyPreSettleControllerBackToSearchWithoutSettlingRequest, PharmacyPreSettleControllerSettlePaymentAndNavigateToPrintRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-pre-settle',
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
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
        <button type="button" (click)="backToSearchWithoutSettling()" [disabled]="submitting()">Back To Search</button>
        <button type="button" (click)="checkAndUpdateBalance()" [disabled]="submitting()">checkAndUpdateBalance</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="settlePaymentAndNavigateToPrint()" [disabled]="submitting()">Accept Payment and Settle</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod" (change)="ajax_paymentMethod_change()">
          <option [ngValue]="null">Select Payment</option>
          @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, filter, filterMatchMode -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentScheme" formControlName="paymentScheme">
          <option [ngValue]="null">No Discount Scheme</option>
          @for (item of paymentSchemesForPharmacyOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentScheme not reproduced: class -->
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
        <!-- TODO(widget): p:inputText bound to cashPaid not emitted: widget_attributes_unsupported (disabled) -->
        <label>Balance </label>
        <label>:</label>
        <label>Bill No </label>
        <label>:</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Billed Date </label>
        <label>:</label>
        <span>{{ displayValues.createdAt }}</span>
        <label>Billed Time </label>
        <label>:</label>
        <span>{{ displayValues.createdAt }}</span>
        <label>Billed By </label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Reffered By </label>
        <label>:</label>
        <span>{{ displayValues.referredBy }}</span>
        <label>Comments </label>
        <label>:</label>
        <span>{{ displayValues.comments }}</span>
        <label>Name</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Gender</label>
        <label>:</label>
        <span>{{ displayValues.sex }}</span>
        <label>Date of Birth</label>
        <label>:</label>
        <span>{{ displayValues.dob }}</span>
        <label>Age</label>
        <label>:</label>
        <span>{{ displayValues.ageAsString }}</span>
        <label>Mobile No</label>
        <label>:</label>
        <span>{{ displayValues.mobile }}</span>
        <label>Phone No. </label>
        <label>:</label>
        <span>{{ displayValues.phone }}</span>
        <label>Email</label>
        <label>:</label>
        <span>{{ displayValues.email }}</span>
        <label>National ID No.</label>
        <label>:</label>
        <span>{{ displayValues.nic }}</span>
        <label>Address</label>
        <label>:</label>
        <span>{{ displayValues.address }}</span>
        <label>Area</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyPreSettleController.preBill.billItems not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:commandButton class=ui-button-warning mx-1 event=action update=pBillDetails) bound to pharmacyPreSettleController.checkAndUpdateBalance: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=cmbPs update=panelPaymentDetails pBillDetails discountScheme) bound to paymentMethod: ajax_update_target_static:panelPaymentDetails -->
      <!-- TODO(p:ajax event=change listener=#&#123;pharmacyPreSettleController.updateTotals()&#125; process=&#64;this pay  update=panelPaymentDetails pBillDetails) bound to paymentScheme: ajax_process_target_unresolved:pay -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:8004: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:8560: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:9805: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:10370: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:10928: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:11481: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;pharmacyPreSettleController.checkAndUpdateBalance()&#125; process=&#64;this update=pBillDetails) bound to offset:12036: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=total dis netTotal paid update=balance netTotal) bound to pharmacyPreSettleController.cashPaid: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyBillPreSettleComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentSchemesForPharmacyOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number; deptId: string; createdAt: string; name: string; referredBy: unknown; comments: string; sex: unknown; dob: string; ageAsString: string; mobile: string; phone: string; email: string; nic: string; address: string } = { total: 0, discount: 0, netTotal: 0, deptId: '', createdAt: '', name: '', referredBy: null, comments: '', sex: null, dob: '', ageAsString: '', mobile: '', phone: '', email: '', nic: '', address: '' };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentScheme: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected paymentSchemeController: { paymentSchemesForPharmacy: Record<string, string>[] } = { paymentSchemesForPharmacy: [] };

  protected pharmacyPreSettleController: { cashPaid: number | null } = { cashPaid: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly paymentSchemeControllerApi: PaymentSchemeControllerApi,
    private readonly pharmacyPreSettleControllerApi: PharmacyPreSettleControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_pre_settle.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-pre-settle-xhtml');
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemeController.paymentSchemesForPharmacy = value;  },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy', error); },
    });
    this.pharmacyPreSettleControllerApi.getCashPaid().subscribe({
      next: (value) => { this.pharmacyPreSettleController.cashPaid = value; /* TODO(read): scalar_control_not_proven: pharmacyPreSettleController.cashPaid */ },
      error: (error: unknown) => { console.error('pharmacyPreSettleController.cashPaid', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$2().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~2 items', error); },
    });
    this.paymentSchemeControllerApi.getPaymentSchemesForPharmacy().subscribe({
      next: (value) => { this.paymentSchemesForPharmacyOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('paymentSchemeController.paymentSchemesForPharmacy items', error); },
    });
  }

  protected backToSearchWithoutSettling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: pharmacyPreSettleController.backToSearchWithoutSettling
    // business logic not yet extracted for backToSearchWithoutSettling — see eir::uir's module docs
    console.warn("backToSearchWithoutSettling: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-search-pre-bill; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_bill_pre_settle.xhtml)
    this.submitting.set(false);
  }

  protected checkAndUpdateBalance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: pharmacyPreSettleController.checkAndUpdateBalance
    // business logic not yet extracted for checkAndUpdateBalance — see eir::uir's module docs
    console.warn("checkAndUpdateBalance: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_return_type_not_string (source: src/main/webapp/pharmacy/pharmacy_bill_pre_settle.xhtml)
    this.submitting.set(false);
  }

  protected settlePaymentAndNavigateToPrint(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): record_control_not_proven: pharmacyPreSettleController.settlePaymentAndNavigateToPrint
    // business logic not yet extracted for settlePaymentAndNavigateToPrint — see eir::uir's module docs
    console.warn("settlePaymentAndNavigateToPrint: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_bill_pre_settle.xhtml)
    this.submitting.set(false);
  }

  protected ajax_paymentMethod_change(): void {
    if (this.form.controls['paymentMethod'].invalid) {
      this.form.controls['paymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for pharmacyPreSettleController.checkAndUpdateBalance
  }
}

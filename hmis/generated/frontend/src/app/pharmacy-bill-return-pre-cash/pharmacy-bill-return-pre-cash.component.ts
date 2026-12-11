import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { PharmacyRefundForItemReturnsControllerApi } from '../api/pharmacy-refund-for-item-returns-controller.api';
import { PharmacyRefundForItemReturnsControllerRefundBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-return-pre-cash',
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
        <span>{{ displayValues.netTotal }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Payment Method:</label>
        <span>{{ displayValues.paymentMethod }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyRefundForItemReturnsController.originalBillPayments not emitted: table_attributes_unsupported (column:rendered) -->
        <button type="button" (click)="settleRefundForReturnItems()" [disabled]="submitting()">Refund</button>
        <label>Return Comments</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="refundComment" type="text" formControlName="refundComment" class="w-100" />
        <label>Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Select paymentMethod</option>
          @for (item of paymentMethodsForPharmacyBillingOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class, validation_message:requiredMessage -->
      <!-- TODO(widget): p:dataTable bound to pharmacyRefundForItemReturnsController.itemReturnBill.billItems not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="recreateModel()" [disabled]="submitting()">Back to Search</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      }
      <!-- TODO(p:ajax event= process=cmbPs update=paymentDetails) bound to paymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;billRefundConfigDialog&#39;).show();) bound to offset:24136: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;billRefundConfigDialog&#39;).show();) bound to offset:24136: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary ms-2 event=action onclick=PF(&#39;billRefundConfigDialog&#39;).hide();) bound to offset:29113: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary ms-2 event=action onclick=PF(&#39;billRefundConfigDialog&#39;).hide();) bound to offset:29113: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyBillReturnPreCashComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPharmacyBillingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { netTotal: number; deptId: string; paymentMethod: unknown; total: number; discount: number } = { netTotal: 0, deptId: '', paymentMethod: null, total: 0, discount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    refundComment: [''],
    paymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected pharmacyRefundForItemReturnsController: { refundBill: PharmacyRefundForItemReturnsControllerRefundBillView | null; refundComment: string | null } = { refundBill: null, refundComment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly pharmacyRefundForItemReturnsControllerApi: PharmacyRefundForItemReturnsControllerApi,
  ) {}
  // TODO(nav): outcome "pharmacy_search_pre_refund_bill_for_return_cash" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/pharmacy/pharmacy_bill_return_pre_cash.xhtml@24642)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-return-pre-cash-xhtml');
    this.pharmacyRefundForItemReturnsControllerApi.getRefundBill().subscribe({
      next: (value) => { this.pharmacyRefundForItemReturnsController.refundBill = value;  },
      error: (error: unknown) => { console.error('pharmacyRefundForItemReturnsController.refundBill', error); },
    });
    this.pharmacyRefundForItemReturnsControllerApi.getRefundComment().subscribe({
      next: (value) => { this.pharmacyRefundForItemReturnsController.refundComment = value; if (value != null) { this.form.patchValue({ refundComment: value }); } },
      error: (error: unknown) => { console.error('pharmacyRefundForItemReturnsController.refundComment', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBilling$2().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBilling~2 items', error); },
    });
  }

  protected settleRefundForReturnItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: pharmacyRefundForItemReturnsController.settleRefundForReturnItems
    // business logic not yet extracted for settleRefundForReturnItems — see eir::uir's module docs
    console.warn("settleRefundForReturnItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected recreateModel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.recreateModel().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreateModel', error);
        this.submitting.set(false);
      },
    });
  }
}

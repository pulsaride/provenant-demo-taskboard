import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { PaymentMethod, PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest } from '../api/models';

@Component({
  selector: 'app-pharmacy-cancel-bill-retail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="pharmacyRetailCancelBillWithStock()" data-legacy-body>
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
        <input id="comments" type="text" formControlName="comments" class="p-2 w-50" placeholder="Enter Comments to Cancel Bill" />
        <button type="submit" [disabled]="submitting()">CANCEL</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          <option [ngValue]="null">Same as Billed</option>
          @for (item of paymentMethodsForPharmacyBillCancellationsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label>Supplier ​Name:</label>
        <span>{{ displayValues.toInstitution }}</span>
        <label>Bill No :</label>
        <span>{{ displayValues.deptId }}</span>
        <label>Total :</label>
        <span>{{ displayValues.total }}</span>
        <label>Discount :</label>
        <span>{{ displayValues.discount }}</span>
        <label>Net Total :</label>
        <span>{{ displayValues.netTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to pharmacyBillSearch.bill.billItems not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      }
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-bill">pharmacy-pharmacy-search-sale-bill</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-pre-bill">pharmacy-pharmacy-search-sale-pre-bill</button>
      <!-- TODO(p:commandButton class=ui-button-secondary mx-2 event=action onclick=history.back(); return false;) bound to offset:2110: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-2 event=action onclick=history.back(); return false;) bound to offset:2110: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;cancelBillConfigDialog&#39;).show();) bound to offset:8077: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;cancelBillConfigDialog&#39;).show();) bound to offset:8077: ajax_script_not_carried:onclick -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action) bound to offset:8498: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning m-1 event=action) bound to offset:8840: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=cancelBillConfigForm) bound to offset:11341: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;cancelBillConfigDialog&#39;).hide(); return false;) bound to offset:17255: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;cancelBillConfigDialog&#39;).hide(); return false;) bound to offset:17255: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyCancelBillRetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForPharmacyBillCancellationsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { toInstitution: unknown; deptId: string; total: number; discount: number; netTotal: number } = { toInstitution: null, deptId: '', total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForPharmacyBillCancellations: Record<string, string>[] } = { paymentMethodsForPharmacyBillCancellations: [] };

  protected pharmacyBillSearch: { paymentMethod: PaymentMethod | null } = { paymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-cancel-bill-retail-xhtml');
    this.pharmacyBillSearchApi.getPaymentMethod().subscribe({
      next: (value) => { this.pharmacyBillSearch.paymentMethod = value;  },
      error: (error: unknown) => { console.error('pharmacyBillSearch.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBillCancellations().subscribe({
      next: (value) => { this.enumController.paymentMethodsForPharmacyBillCancellations = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBillCancellations', error); },
    });
    this.enumControllerApi.getPaymentMethodsForPharmacyBillCancellations().subscribe({
      next: (value) => { this.paymentMethodsForPharmacyBillCancellationsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForPharmacyBillCancellations items', error); },
    });
  }

  protected pharmacyRetailCancelBillWithStock(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { billComments: this.form.getRawValue().comments, paymentMethod: this.form.getRawValue().paymentMethod } as unknown as PharmacyBillSearchPharmacyRetailCancelBillWithStockRequest;
    this.pharmacyBillSearchApi.pharmacyRetailCancelBillWithStock(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('pharmacyRetailCancelBillWithStock', error);
        this.submitting.set(false);
      },
    });
  }
}

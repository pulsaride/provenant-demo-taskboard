import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SaleReturnControllerApi } from '../api/sale-return-controller.api';
import { PaymentMethod, SaleReturnControllerReturnBillView } from '../api/models';

@Component({
  selector: 'app-pharmacy-bill-return-retail',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): call bound to pageAdminController.navigateToPageAdmin not emitted: endpoint_not_available -->
        <button type="button" (click)="navigateBackToReprintBill()" [disabled]="submitting()">Back to Reprint</button>
      <!-- TODO(widget): p:dataTable bound to saleReturnController.billItems not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to saleReturnController.originalBillPayments not emitted: table_attributes_unsupported (column:rendered) -->
        <label class="form-label">Gross Amount</label>
        <span>{{ displayValues.total }}</span>
        <label class="form-label">Discount Receivable</label>
        <span>{{ displayValues.discount }}</span>
        <label class="form-label">Receivable Amount</label>
        <span>{{ displayValues.netTotal }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="returnBillcomment" formControlName="returnBillcomment" (blur)="ajax_returnBillcomment_blur()" class="form-control"></textarea>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="returnPaymentMethod" formControlName="returnPaymentMethod">
          @for (item of paymentMethodsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to returnPaymentMethod not reproduced: class -->
        <button type="button" (click)="settle()" [disabled]="submitting()">Return</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Search Phrmacy Sale</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:dialog bound to  not emitted: dialog_attributes_unsupported:rendered -->
      }
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-bill">pharmacy-pharmacy-search-sale-bill</button>
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=itemList :#&#123;p:resolveFirstComponentWithId(&#39;totalPanel&#39;,view).clientId&#125;) bound to saleReturnController.fillReturningQty: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=blur listener=#&#123;saleReturnController.onEdit(ph)&#125; process=txtReturnQty update=:#&#123;p:resolveFirstComponentWithId(&#39;totalPanel&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;msgs&#39;,view).clientId&#125; txtReturnQty) bound to ph.qty: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=paymentDetails) bound to returnPaymentMethod: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;retailSaleReturnConfigDialog&#39;).show();) bound to offset:22419: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;retailSaleReturnConfigDialog&#39;).show();) bound to offset:22419: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=retailSaleReturnConfigForm) bound to offset:25846: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;retailSaleReturnConfigDialog&#39;).hide(); return false;) bound to offset:31575: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;retailSaleReturnConfigDialog&#39;).hide(); return false;) bound to offset:31575: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyBillReturnRetailComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { total: number; discount: number; netTotal: number } = { total: 0, discount: 0, netTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    returnBillcomment: [''],
    returnPaymentMethod: [null, [Validators.required]], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected saleReturnController: { returnBill: SaleReturnControllerReturnBillView | null; returnBillcomment: string | null; returnPaymentMethod: PaymentMethod | null } = { returnBill: null, returnBillcomment: null, returnPaymentMethod: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly saleReturnControllerApi: SaleReturnControllerApi,
  ) {}
  // TODO(nav): outcome "/admin/page_configuration_view?faces-redirect=true" -> /page-configuration-view; action method navigateToPageAdmin(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_bill_return_retail.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-bill-return-retail-xhtml');
    this.saleReturnControllerApi.getReturnBill().subscribe({
      next: (value) => { this.saleReturnController.returnBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('saleReturnController.returnBill', error); },
    });
    this.saleReturnControllerApi.getReturnBillcomment().subscribe({
      next: (value) => { this.saleReturnController.returnBillcomment = value; if (value != null) { this.form.patchValue({ returnBillcomment: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('saleReturnController.returnBillcomment', error); },
    });
    this.saleReturnControllerApi.getReturnPaymentMethod().subscribe({
      next: (value) => { this.saleReturnController.returnPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('saleReturnController.returnPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethods$2().subscribe({
      next: (value) => { this.paymentMethodsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethods~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('returnPaymentMethod', this.paymentMethodsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateBackToReprintBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyBillSearch.navigateBackToReprintBill
    // business logic not yet extracted for navigateBackToReprintBill — see eir::uir's module docs
    console.warn("navigateBackToReprintBill: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /pharmacy-reprint-bill-sale-cashier; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/pharmacy_bill_return_retail.xhtml)
    this.submitting.set(false);
  }

  protected settle(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: saleReturnController.settle
    // business logic not yet extracted for settle — see eir::uir's module docs
    console.warn("settle: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: saleReturnController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_returnBillcomment_blur(): void {
    if (this.form.controls['returnBillcomment'].invalid) {
      this.form.controls['returnBillcomment'].markAsTouched();
      return;
    }
  }
}

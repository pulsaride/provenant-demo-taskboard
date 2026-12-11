import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PharmacyBillSearchApi } from '../api/pharmacy-bill-search.api';
import { PharmacySaleForCashierControllerApi } from '../api/pharmacy-sale-for-cashier-controller.api';

@Component({
  selector: 'app-pharmacy-reprint-bill-sale-cashier',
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
      <button type="button" (click)="navigateToSearchSalePreBill()" [disabled]="submitting()">Search Bills</button>
      <button type="button" (click)="navigateToPharmacyBillForCashier()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="navigateToReturnItemsOnly()" [disabled]="submitting()">Return Items Only</button>
      <button type="button" (click)="navigateToReturnGoodsAndPayment()" [disabled]="submitting()">Return Goods and Payment</button>
      <dialog id="dlg_settleReprintConfigDialog">
        <header>Pharmacy Settle Payment Reprint Configuration</header>
        <div class="row">
          <div class="col-12">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Settle Payment Bill Reprint Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="settlePaymentPosPaper" class="ms-2">POS Paper with Items</label>
                  <input id="settlePaymentPosPaper" type="checkbox" formControlName="settlePaymentPosPaper" />
                  <small class="form-text text-muted d-block">Standard thermal printer paper format with item details</small>
                </div>
                <div class="mb-3">
                  <label for="settlePaymentPosPaperCustom1" class="ms-2">POS Paper Custom 1 with Items</label>
                  <input id="settlePaymentPosPaperCustom1" type="checkbox" formControlName="settlePaymentPosPaperCustom1" />
                  <small class="form-text text-muted d-block">Custom thermal printer paper format with item details</small>
                </div>
                <div class="mb-3">
                  <label for="settlePaymentCustom1" class="ms-2">Custom Format 1</label>
                  <input id="settlePaymentCustom1" type="checkbox" formControlName="settlePaymentCustom1" />
                  <small class="form-text text-muted d-block">Custom settle payment template design 1</small>
                </div>
                <div class="mb-3">
                  <label for="settlePaymentCustom2" class="ms-2">Custom Format 2</label>
                  <input id="settlePaymentCustom2" type="checkbox" formControlName="settlePaymentCustom2" />
                  <small class="form-text text-muted d-block">Custom settle payment template design 2</small>
                </div>
                <div class="mb-3">
                  <label for="settlePaymentCustom3" class="ms-2">Custom Format 3</label>
                  <input id="settlePaymentCustom3" type="checkbox" formControlName="settlePaymentCustom3" />
                  <small class="form-text text-muted d-block">Custom settle payment template design 3</small>
                </div>
                <div class="mb-3">
                  <label for="settlePaymentPosHeaderPaper" class="ms-2">POS Paper with Header</label>
                  <input id="settlePaymentPosHeaderPaper" type="checkbox" formControlName="settlePaymentPosHeaderPaper" />
                  <small class="form-text text-muted d-block">POS paper with pre-printed header space</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="settleReprintConfigMessages">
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
        <button type="button" (click)="hide_settleReprintConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <button type="button" routerLink="/pharmacy-cancel-bill-retail">pharmacy-cancel-bill-retail</button>
      <button type="button" routerLink="/pharmacy-search-pre-bill">pharmacy-search-pre-bill</button>
      <!-- TODO(p:commandButton class=ui-button-secondary mx-1 event=action onclick=PF(&#39;settleReprintConfigDialog&#39;).show();) bound to offset:2572: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=settleConfigForm) bound to offset:13363: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;settleReprintConfigDialog&#39;).hide(); return false;) bound to offset:19327: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;settleReprintConfigDialog&#39;).hide(); return false;) bound to offset:19327: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyReprintBillSaleCashierComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    settlePaymentPosPaper: [false],
    settlePaymentPosPaperCustom1: [false],
    settlePaymentCustom1: [false],
    settlePaymentCustom2: [false],
    settlePaymentCustom3: [false],
    settlePaymentPosHeaderPaper: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyBillSearchApi: PharmacyBillSearchApi,
    private readonly pharmacySaleForCashierControllerApi: PharmacySaleForCashierControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-reprint-bill-sale-cashier-xhtml');
  }

  protected navigateToSearchSalePreBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyBillSearchApi.navigateToSearchSalePreBill().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-pharmacy-search-sale-pre-bill');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToSearchSalePreBill', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharmacyBillForCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleForCashierControllerApi.navigateToPharmacyBillForCashier().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-bill-retail-sale-for-cashier');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharmacyBillForCashier', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleController.resetAll
    // business logic not yet extracted for resetAll — see eir::uir's module docs
    console.warn("resetAll: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToReturnItemsOnly(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale_cashier.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_return_pre?faces-redirect=true" -> /pharmacy-bill-return-pre; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale_cashier.xhtml)
    this.pharmacyBillSearchApi.navigateToReturnItemsOnly().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReturnItemsOnly', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReturnGoodsAndPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_reprint_bill_sale_cashier.xhtml)
    this.pharmacyBillSearchApi.navigateToReturnGoodsAndPayment().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToReturnGoodsAndPayment', error);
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
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyConfigController.saveConfig
    // business logic not yet extracted for saveConfig — see eir::uir's module docs
    console.warn("saveConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_settleReprintConfigDialog(): void {
    (document.getElementById('dlg_settleReprintConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_settleReprintConfigDialog(): void {
    (document.getElementById('dlg_settleReprintConfigDialog') as HTMLDialogElement | null)?.close();
  }
}

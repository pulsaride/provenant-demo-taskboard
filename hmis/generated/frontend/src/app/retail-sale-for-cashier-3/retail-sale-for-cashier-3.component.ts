import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { PharmacySaleForCashierController3Api } from '../api/pharmacy-sale-for-cashier-controller3.api';

@Component({
  selector: 'app-retail-sale-for-cashier-3',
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
      <button type="button" (click)="navigateToManagePharmacyTokens()" [disabled]="submitting()">Manage Pharmacy Tokens </button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 1</button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 2</button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 3</button>
      <button type="button" (click)="toPharmacyRetailSaleForCashier()" [disabled]="submitting()">Sale 4</button>
      <button type="button" (click)="navigateToPharmacyBillForCashier()" [disabled]="submitting()">To Create New Bill for Cashier </button>
      <dialog id="dlg_configDialog">
        <header>Pharmacy Retail Sale Printer Configuration</header>
        <div class="row">
          <div class="col-md-6">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-file-alt"></i> Bill Paper Settings</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label for="posPaper" class="ms-2">POS Paper</label>
                  <input id="posPaper" type="checkbox" formControlName="posPaper" />
                  <small class="form-text text-muted d-block">Standard thermal printer paper format</small>
                </div>
                <div class="mb-3">
                  <label for="posPaperCustom1" class="ms-2">POS Paper Custom 1</label>
                  <input id="posPaperCustom1" type="checkbox" formControlName="posPaperCustom1" />
                  <small class="form-text text-muted d-block">Custom thermal printer paper format</small>
                </div>
                <div class="mb-3">
                  <label for="fiveFivePaper" class="ms-2">FiveFive Paper (No Header)</label>
                  <input id="fiveFivePaper" type="checkbox" formControlName="fiveFivePaper" />
                  <small class="form-text text-muted d-block">5.5&quot; width paper without header space</small>
                </div>
                <div class="mb-3">
                  <label for="posHeaderPaper" class="ms-2">POS Paper with Header</label>
                  <input id="posHeaderPaper" type="checkbox" formControlName="posHeaderPaper" />
                  <small class="form-text text-muted d-block">POS paper with pre-printed header space</small>
                </div>
                <div class="mb-3">
                  <label for="custom1Paper" class="ms-2">Custom Format 1</label>
                  <input id="custom1Paper" type="checkbox" formControlName="custom1Paper" />
                  <small class="form-text text-muted d-block">Custom bill template design 1</small>
                </div>
                <div class="mb-3">
                  <label for="custom2Paper" class="ms-2">Custom Format 2</label>
                  <input id="custom2Paper" type="checkbox" formControlName="custom2Paper" />
                  <small class="form-text text-muted d-block">Custom bill template design 2</small>
                </div>
                <div class="mb-3">
                  <label for="custom3Paper" class="ms-2">Custom Format 3</label>
                  <input id="custom3Paper" type="checkbox" formControlName="custom3Paper" />
                  <small class="form-text text-muted d-block">Custom bill template design 3</small>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="card config-section">
              <div class="card-header">
                <h6><i class="fas fa-ticket-alt"></i> Token Paper Settings</h6>
              </div>
              <div class="card-body">
                <h6 class="text-muted">Token Paper Types</h6>
                <div class="mb-3">
                  <label for="tokenFiveFivePaper" class="ms-2">Token - FiveFive Paper with Header</label>
                  <input id="tokenFiveFivePaper" type="checkbox" formControlName="tokenFiveFivePaper" />
                  <small class="form-text text-muted d-block">5.5&quot; token paper with blank space for printed heading</small>
                </div>
                <div class="mb-3">
                  <label for="tokenPosPaper" class="ms-2">Token - POS Paper</label>
                  <input id="tokenPosPaper" type="checkbox" formControlName="tokenPosPaper" />
                  <small class="form-text text-muted d-block">Standard POS paper format for tokens</small>
                </div>
                <div class="mb-3">
                  <label for="tokenPosPaperCustom1" class="ms-2">Token - POS Paper Custom 1</label>
                  <input id="tokenPosPaperCustom1" type="checkbox" formControlName="tokenPosPaperCustom1" />
                  <small class="form-text text-muted d-block">Custom POS paper format for tokens</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <div class="ui-messages ui-widget" aria-live="polite" id="configMessages">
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
        <button type="button" (click)="hide_configDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:maximizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:commandButton class=ui-button-secondary m-1 event=action onclick=PF(&#39;configDialog&#39;).show();) bound to offset:1019: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;pharmacyConfigController.loadCurrentConfig&#125; update=configForm) bound to offset:11467: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;configDialog&#39;).hide(); return false;) bound to offset:20241: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;configDialog&#39;).hide(); return false;) bound to offset:20241: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class RetailSaleForCashier3Component {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    posPaper: [false],
    posPaperCustom1: [false],
    fiveFivePaper: [false],
    posHeaderPaper: [false],
    custom1Paper: [false],
    custom2Paper: [false],
    custom3Paper: [false],
    tokenFiveFivePaper: [false],
    tokenPosPaper: [false],
    tokenPosPaperCustom1: [false],
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly pharmacySaleForCashierController3Api: PharmacySaleForCashierController3Api,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml@1611)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml@2166)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml@2868)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-printing-retail-sale-for-cashier-3-xhtml');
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
    // TODO(nav): every outcome of this action leads to /pharmacy-tokens; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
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
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_1?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-1; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_2?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-2; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/pharmacy_bill_retail_sale_for_cashier_3?faces-redirect=true" -> /pharmacy-bill-retail-sale-for-cashier-3; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier?faces-redirect=true" -> /retail-sale-for-cashier; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier_1?faces-redirect=true" -> /retail-sale-for-cashier-1; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier_2?faces-redirect=true" -> /retail-sale-for-cashier-2; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    // TODO(nav): outcome "/pharmacy/printing/retail_sale_for_cashier_3?faces-redirect=true" -> /retail-sale-for-cashier-3; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/printing/retail_sale_for_cashier_3.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPharmacyBillForCashier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacySaleForCashierController3Api.navigateToPharmacyBillForCashier().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/pharmacy-bill-retail-sale-for-cashier-3');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharmacyBillForCashier', error);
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

  protected show_configDialog(): void {
    (document.getElementById('dlg_configDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_configDialog(): void {
    (document.getElementById('dlg_configDialog') as HTMLDialogElement | null)?.close();
  }
}

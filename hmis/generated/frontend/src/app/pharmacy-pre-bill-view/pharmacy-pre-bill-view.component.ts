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
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-pharmacy-pre-bill-view',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                View Pharmacy Pre-Bill
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <div class="nonPrintBlock row">
                  <div class="col-6">
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <label class="m-2">Paper Type</label>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <select id="pharmacyBillPaperType" formControlName="pharmacyBillPaperType">
                      <option [ngValue]="null">Please Select Paper Type</option>
                      @for (item of paperTypesOptions(); track $index) {
                        <option [ngValue]="item.value">{{ item.label }}</option>
                      }
                    </select>
                    <!-- TODO(widget-attributes): attributes bound to pharmacyBillPaperType not reproduced: class -->
                    <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <br>
                    <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
                    <small class="text-warning" style="font-weight: bold;">Original Print:</small>
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                  </div>
                  <div class="col-4">
                    <button type="button" (click)="navigateToManagePharmacyTokens()" [disabled]="submitting()">Manage Pharmacy Tokens</button>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="pharmacyRetailSale()" [disabled]="submitting()">Sale 1</button>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="pharmacyRetailSale()" [disabled]="submitting()">Sale 2</button>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="pharmacyRetailSale()" [disabled]="submitting()">Sale 3</button>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="pharmacyRetailSale()" [disabled]="submitting()">Sale 4</button>
                  </div>
                  <div class="col-2">
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="resetAll()" [disabled]="submitting()">New Bill</button>
                  </div>
                </div>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-bill-retail-sale-for-cashier" [queryParams]="conversation.carried()">pharmacy-bill-retail-sale-for-cashier</button>
      <button type="button" routerLink="/pharmacy-bill-retail-sale-for-cashier-1" [queryParams]="conversation.carried()">pharmacy-bill-retail-sale-for-cashier-1</button>
      <button type="button" routerLink="/pharmacy-bill-retail-sale-for-cashier-2" [queryParams]="conversation.carried()">pharmacy-bill-retail-sale-for-cashier-2</button>
      <button type="button" routerLink="/pharmacy-bill-retail-sale-for-cashier-3" [queryParams]="conversation.carried()">pharmacy-bill-retail-sale-for-cashier-3</button>
      <!-- TODO(p:commandButton class=m-1 event=action) bound to pharmacySaleController.pharmacyRetailSale: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 event=action) bound to pharmacySaleController1.pharmacyRetailSale: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 event=action) bound to pharmacySaleController2.pharmacyRetailSale: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=m-1 event=action) bound to pharmacySaleController3.pharmacyRetailSale: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PharmacyPreBillViewComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    pharmacyBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "/common/search_bill?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/view/pharmacy_pre_bill_view.xhtml@916)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/view/pharmacy_pre_bill_view.xhtml@5105)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/view/pharmacy_pre_bill_view.xhtml@5630)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/pharmacy/view/pharmacy_pre_bill_view.xhtml@6305)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-view-pharmacy-pre-bill-view-xhtml');
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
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
    // TODO(nav): every outcome of this action leads to /pharmacy-tokens; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/pharmacy/view/pharmacy_pre_bill_view.xhtml)
    this.submitting.set(false);
  }

  protected pharmacyRetailSale(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacySaleController.pharmacyRetailSale
    // business logic not yet extracted for pharmacyRetailSale — see eir::uir's module docs
    console.warn("pharmacyRetailSale: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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
}

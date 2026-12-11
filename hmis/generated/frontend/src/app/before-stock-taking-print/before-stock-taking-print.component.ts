import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-before-stock-taking-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
              <div class="d-flex justify-content-between">
                Before Stock Taking
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content"></div>
        </div>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 16px;"> Before Stock Taking </div>
            <div class="d-flex justify-content-center m-3">
              <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
              <span class="label">System Stock:</span>
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <span class="label">Stock Quantity:</span>
              <span>{{ displayValues.qty }}</span>
              <span class="label">Department:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
              <span class="label">Item Category:</span>
              <!-- TODO(ui_text): text_expression_not_carried -->
            </div>
          </div>
      <!-- TODO(widget): p:dataTable bound to pharmacyController.stockList not emitted: endpoint_not_available -->
        </div>
      }
      <button type="button" routerLink="/before-stock-taking" [queryParams]="conversation.carried()">before-stock-taking</button>
    </form>
  `,
})
export class BeforeStockTakingPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { qty: number } = { qty: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { qty: number | null } = { qty: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-before-stock-taking-print-xhtml');
    this.pharmacyControllerApi.getQty().subscribe({
      next: (value) => { this.pharmacyController.qty = value;  },
      error: (error: unknown) => { console.error('pharmacyController.qty', error); },
    });
  }
}

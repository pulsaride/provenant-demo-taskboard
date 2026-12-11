import { ChangeDetectionStrategy, Component } from '@angular/core';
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

@Component({
  selector: 'app-webapp-home',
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
        <!-- TODO(ui_text): stylesheet_not_carried -->
        <div class="home-icon-grid">
      <!-- TODO(widget): ui:repeat bound to sessionController.groupedUserIcons not emitted: endpoint_not_available -->
        </div>
      }
      <button type="button" routerLink="/bill-dealor" [queryParams]="conversation.carried()">bill-dealor</button>
      <button type="button" routerLink="/bill-dealor-all" [queryParams]="conversation.carried()">bill-dealor-all</button>
      <button type="button" routerLink="/channel-channel-scheduling-index" [queryParams]="conversation.carried()">channel-channel-scheduling-index</button>
      <button type="button" routerLink="/collecting-centre-search-bill-own" [queryParams]="conversation.carried()">collecting-centre-search-bill-own</button>
      <button type="button" routerLink="/dealor-due" [queryParams]="conversation.carried()">dealor-due</button>
      <button type="button" routerLink="/dealor-due-age" [queryParams]="conversation.carried()">dealor-due-age</button>
      <button type="button" routerLink="/index-pharmacy-due-access" [queryParams]="conversation.carried()">index-pharmacy-due-access</button>
      <button type="button" routerLink="/investigation-search-for-reporting-bht" [queryParams]="conversation.carried()">investigation-search-for-reporting-bht</button>
      <button type="button" routerLink="/inward-bill-surgery-issue" [queryParams]="conversation.carried()">inward-bill-surgery-issue</button>
      <button type="button" routerLink="/inward-inward-search-service" [queryParams]="conversation.carried()">inward-inward-search-service</button>
      <button type="button" routerLink="/inward-reports" [queryParams]="conversation.carried()">inward-reports</button>
      <button type="button" routerLink="/inward-search-final" [queryParams]="conversation.carried()">inward-search-final</button>
      <button type="button" routerLink="/inward-search-final-check" [queryParams]="conversation.carried()">inward-search-final-check</button>
      <button type="button" routerLink="/inward-search-intrim" [queryParams]="conversation.carried()">inward-search-intrim</button>
      <button type="button" routerLink="/inward-search-professional" [queryParams]="conversation.carried()">inward-search-professional</button>
      <button type="button" routerLink="/inward-search-professional-estimate" [queryParams]="conversation.carried()">inward-search-professional-estimate</button>
      <button type="button" routerLink="/inward-search-provisional" [queryParams]="conversation.carried()">inward-search-provisional</button>
      <button type="button" routerLink="/issue-rate-margin-manager" [queryParams]="conversation.carried()">issue-rate-margin-manager</button>
      <button type="button" routerLink="/opd-bill-search" [queryParams]="conversation.carried()">opd-bill-search</button>
      <button type="button" routerLink="/opd-patient-edit" [queryParams]="conversation.carried()">opd-patient-edit</button>
      <button type="button" routerLink="/opd-patient-search" [queryParams]="conversation.carried()">opd-patient-search</button>
      <button type="button" routerLink="/opd-search-bill-fee-payment" [queryParams]="conversation.carried()">opd-search-bill-fee-payment</button>
      <button type="button" routerLink="/opd-search-bill-full-paid" [queryParams]="conversation.carried()">opd-search-bill-full-paid</button>
      <button type="button" routerLink="/opd-search-bill-full-paid-bills" [queryParams]="conversation.carried()">opd-search-bill-full-paid-bills</button>
      <button type="button" routerLink="/opd-search-bill-to-pay" [queryParams]="conversation.carried()">opd-search-bill-to-pay</button>
      <button type="button" routerLink="/opd-search-billitem-own" [queryParams]="conversation.carried()">opd-search-billitem-own</button>
      <button type="button" routerLink="/opd-search-pre-batch-bill" [queryParams]="conversation.carried()">opd-search-pre-batch-bill</button>
      <button type="button" routerLink="/opd-search-pre-bill" [queryParams]="conversation.carried()">opd-search-pre-bill</button>
      <button type="button" routerLink="/opd-search-pre-refund-bill-for-return-cash" [queryParams]="conversation.carried()">opd-search-pre-refund-bill-for-return-cash</button>
      <button type="button" routerLink="/pharmacy-bill-issue-bht" [queryParams]="conversation.carried()">pharmacy-bill-issue-bht</button>
      <button type="button" routerLink="/pharmacy-bill-retail-sale" [queryParams]="conversation.carried()">pharmacy-bill-retail-sale</button>
      <button type="button" routerLink="/pharmacy-bill-wholesale-sale-native" [queryParams]="conversation.carried()">pharmacy-bill-wholesale-sale-native</button>
      <button type="button" routerLink="/pharmacy-grn-costing" [queryParams]="conversation.carried()">pharmacy-grn-costing</button>
      <button type="button" routerLink="/pharmacy-grn-list-for-return" [queryParams]="conversation.carried()">pharmacy-grn-list-for-return</button>
      <button type="button" routerLink="/pharmacy-pharmacy-issue" [queryParams]="conversation.carried()">pharmacy-pharmacy-issue</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-pre-bill-for-return-item-and-cash" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-pre-bill-for-return-item-and-cash</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-pre-bill-for-return-item-only" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-pre-bill-for-return-item-only</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-pre-bill-not-paid" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-pre-bill-not-paid</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-return-bill-pre" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-return-bill-pre</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-bill" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-sale-bill</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-bill-item" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-sale-bill-item</button>
      <button type="button" routerLink="/pharmacy-pharmacy-search-sale-pre-bill" [queryParams]="conversation.carried()">pharmacy-pharmacy-search-sale-pre-bill</button>
      <button type="button" routerLink="/pharmacy-purchase-order-list-for-recieve-dto" [queryParams]="conversation.carried()">pharmacy-purchase-order-list-for-recieve-dto</button>
      <button type="button" routerLink="/pharmacy-purhcase-order-list-to-approve-dto" [queryParams]="conversation.carried()">pharmacy-purhcase-order-list-to-approve-dto</button>
      <button type="button" routerLink="/pharmacy-purhcase-order-list-to-finalize" [queryParams]="conversation.carried()">pharmacy-purhcase-order-list-to-finalize</button>
      <button type="button" routerLink="/pharmacy-search" [queryParams]="conversation.carried()">pharmacy-search</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill" [queryParams]="conversation.carried()">pharmacy-search-issue-bill</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill-item" [queryParams]="conversation.carried()">pharmacy-search-issue-bill-item</button>
      <button type="button" routerLink="/pharmacy-search-issue-bill-return" [queryParams]="conversation.carried()">pharmacy-search-issue-bill-return</button>
      <button type="button" routerLink="/pharmacy-search-pre-bill" [queryParams]="conversation.carried()">pharmacy-search-pre-bill</button>
      <button type="button" routerLink="/pharmacy-search-pre-refund-bill-for-return-cash" [queryParams]="conversation.carried()">pharmacy-search-pre-refund-bill-for-return-cash</button>
      <button type="button" routerLink="/pharmacy-search-return-bill-bht" [queryParams]="conversation.carried()">pharmacy-search-return-bill-bht</button>
      <button type="button" routerLink="/pharmacy-search-sale-bill-bht" [queryParams]="conversation.carried()">pharmacy-search-sale-bill-bht</button>
      <button type="button" routerLink="/pharmacy-search-sale-bill-item-bht" [queryParams]="conversation.carried()">pharmacy-search-sale-bill-item-bht</button>
      <button type="button" routerLink="/pharmacy-transfer-issued-list" [queryParams]="conversation.carried()">pharmacy-transfer-issued-list</button>
      <button type="button" routerLink="/pharmacy-transfer-request" [queryParams]="conversation.carried()">pharmacy-transfer-request</button>
      <button type="button" routerLink="/pharmacy-transfer-request-list" [queryParams]="conversation.carried()">pharmacy-transfer-request-list</button>
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-purchase" [queryParams]="conversation.carried()">pharmacy-wholesale-pharmacy-purchase</button>
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-search-pre-bill-for-return-item-and-cash" [queryParams]="conversation.carried()">pharmacy-wholesale-pharmacy-search-pre-bill-for-return-item-and-cash</button>
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-search-pre-bill-for-return-item-only" [queryParams]="conversation.carried()">pharmacy-wholesale-pharmacy-search-pre-bill-for-return-item-only</button>
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-search-sale-bill" [queryParams]="conversation.carried()">pharmacy-wholesale-pharmacy-search-sale-bill</button>
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-search-sale-bill-item" [queryParams]="conversation.carried()">pharmacy-wholesale-pharmacy-search-sale-bill-item</button>
      <button type="button" routerLink="/pharmacy-wholesale-pharmacy-search-sale-pre-bill" [queryParams]="conversation.carried()">pharmacy-wholesale-pharmacy-search-sale-pre-bill</button>
      <button type="button" routerLink="/report-for-opd-print" [queryParams]="conversation.carried()">report-for-opd-print</button>
      <button type="button" routerLink="/search-dealor-payment" [queryParams]="conversation.carried()">search-dealor-payment</button>
      <button type="button" routerLink="/ward-pharmacy-bht-issue-request-list-for-issue" [queryParams]="conversation.carried()">ward-pharmacy-bht-issue-request-list-for-issue</button>
      <button type="button" routerLink="/webapp-patient-deposit-index" [queryParams]="conversation.carried()">webapp-patient-deposit-index</button>
    </form>
  `,
})
export class WebappHomeComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
  ) {}
  // TODO(nav): outcome "opd_bill_package?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@14353)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_department?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@96460)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_staff?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@97624)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_purchase_rate?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@98723)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_retail_sale_rate?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@99787)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_whole_sale_rate?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@100929)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_expiry_date?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@102068)
  // TODO(nav): outcome "/pharmacy/pharmacy_adjustment_department_all?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@104269)
  // TODO(nav): outcome "/dealerPayment/search_dealor_payment_pre?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@109638)
  // TODO(nav): outcome "/pharmacy/pharmacy_reports_index?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@116204)
  // TODO(nav): outcome "/pharmacy/pharmacy_summery_index?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@120705)
  // TODO(nav): outcome "/dataAdmin/report_execution_logs?faces-redirect=true" unresolved: target_view_not_captured (source: src/main/webapp/home.xhtml@122792)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-home-xhtml');
  }
}

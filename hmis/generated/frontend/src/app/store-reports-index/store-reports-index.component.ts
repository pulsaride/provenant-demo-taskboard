import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { CommonReportApi } from '../api/common-report.api';
import { StoreSaleReportApi } from '../api/store-sale-report.api';

@Component({
  selector: 'app-store-reports-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Store Analytics</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCashierDetailedReport()" [disabled]="submitting()">Cashier Detailed Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Detailed Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Summary Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Sale Detail Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Expenses</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Summary By Supplier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Purchase Summary By Supplier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary By Supplier</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Department Unit Issue by bill</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Department Unit by Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Department Unit Issue by Department - Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Department Unit Issue by Department - Detailed</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Unit Issue Category Wise Summary</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="navigateToCashierDetailedReport()" [disabled]="submitting()">Cashier Detailed Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Cashier Detailed Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="recreteModal()" [disabled]="submitting()">Cashier Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Sale Summary Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Sale Detail Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Sale Summary Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Sale Detail Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">GRN Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">GRN Expenses</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">GRN Summary By Supplier</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Purchase Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Purchase Summary By Supplier</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">GRN Payment Summary By Supplier</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Department Unit Issue by bill</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Department Unit by Department</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Department Unit Issue by Department - Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Department Unit Issue by Department - Detailed</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Unit Issue Category Wise Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="linkButton" (click)="makeNull()" [disabled]="submitting()">Transfer Issue Summary Report By Date</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/inventory-report-department-assets">inventory-report-department-assets</button>
      <button type="button" routerLink="/store-asset-registry">store-asset-registry</button>
      <button type="button" routerLink="/store-department-stock-report-by-batch">store-department-stock-report-by-batch</button>
      <button type="button" routerLink="/store-item-list">store-item-list</button>
      <button type="button" routerLink="/store-report-adjustment-bill-for-stock-taking">store-report-adjustment-bill-for-stock-taking</button>
      <button type="button" routerLink="/store-report-after-stock-taking">store-report-after-stock-taking</button>
      <button type="button" routerLink="/store-report-all-supplier-stock">store-report-all-supplier-stock</button>
      <button type="button" routerLink="/store-report-amp-by-code">store-report-amp-by-code</button>
      <button type="button" routerLink="/store-report-amp-by-name">store-report-amp-by-name</button>
      <button type="button" routerLink="/store-report-asset-issue-summery">store-report-asset-issue-summery</button>
      <button type="button" routerLink="/store-report-asset-transfer-list">store-report-asset-transfer-list</button>
      <button type="button" routerLink="/store-report-before-stock-taking">store-report-before-stock-taking</button>
      <button type="button" routerLink="/store-report-bht-issue-by-item">store-report-bht-issue-by-item</button>
      <button type="button" routerLink="/store-report-cashier-summery-by-user">store-report-cashier-summery-by-user</button>
      <button type="button" routerLink="/store-report-category-stock-by-batch">store-report-category-stock-by-batch</button>
      <button type="button" routerLink="/store-report-department-fast-moving">store-report-department-fast-moving</button>
      <button type="button" routerLink="/store-report-department-non-moving">store-report-department-non-moving</button>
      <button type="button" routerLink="/store-report-department-slow-moving">store-report-department-slow-moving</button>
      <button type="button" routerLink="/store-report-department-stock-by-batch">store-report-department-stock-by-batch</button>
      <button type="button" routerLink="/store-report-department-stock-by-batch-expiary">store-report-department-stock-by-batch-expiary</button>
      <button type="button" routerLink="/store-report-department-stock-by-batch-minus">store-report-department-stock-by-batch-minus</button>
      <button type="button" routerLink="/store-report-department-stock-by-item">store-report-department-stock-by-item</button>
      <button type="button" routerLink="/store-report-grn-billitem-store">store-report-grn-billitem-store</button>
      <button type="button" routerLink="/store-report-grn-billitem-store-asset">store-report-grn-billitem-store-asset</button>
      <button type="button" routerLink="/store-report-grn-detail">store-report-grn-detail</button>
      <button type="button" routerLink="/store-report-grn-detail-by-supplier">store-report-grn-detail-by-supplier</button>
      <button type="button" routerLink="/store-report-grn-detail-expencess">store-report-grn-detail-expencess</button>
      <button type="button" routerLink="/store-report-grn-payment-detail">store-report-grn-payment-detail</button>
      <button type="button" routerLink="/store-report-grn-payment-detail-by-supplier">store-report-grn-payment-detail-by-supplier</button>
      <button type="button" routerLink="/store-report-institution-movement">store-report-institution-movement</button>
      <button type="button" routerLink="/store-report-issue-by-date-summery">store-report-issue-by-date-summery</button>
      <button type="button" routerLink="/store-report-purchase-detail">store-report-purchase-detail</button>
      <button type="button" routerLink="/store-report-purchase-detail-by-supplier">store-report-purchase-detail-by-supplier</button>
      <button type="button" routerLink="/store-report-purchase-expenses">store-report-purchase-expenses</button>
      <button type="button" routerLink="/store-report-sale-by-date-detail">store-report-sale-by-date-detail</button>
      <button type="button" routerLink="/store-report-sale-by-date-detail-payment-method">store-report-sale-by-date-detail-payment-method</button>
      <button type="button" routerLink="/store-report-sale-by-date-summery">store-report-sale-by-date-summery</button>
      <button type="button" routerLink="/store-report-sale-by-date-summery-payment-method">store-report-sale-by-date-summery-payment-method</button>
      <button type="button" routerLink="/store-report-staff-stock-by-batch">store-report-staff-stock-by-batch</button>
      <button type="button" routerLink="/store-report-supplier-stock-by-batch">store-report-supplier-stock-by-batch</button>
      <button type="button" routerLink="/store-report-transfer-issue-bill">store-report-transfer-issue-bill</button>
      <button type="button" routerLink="/store-report-transfer-issue-bill-item">store-report-transfer-issue-bill-item</button>
      <button type="button" routerLink="/store-report-transfer-receive-bill">store-report-transfer-receive-bill</button>
      <button type="button" routerLink="/store-report-transfer-receive-bill-item">store-report-transfer-receive-bill-item</button>
      <button type="button" routerLink="/store-report-unit-issue-bill">store-report-unit-issue-bill</button>
      <button type="button" routerLink="/store-report-unit-issue-bill-1">store-report-unit-issue-bill-1</button>
      <button type="button" routerLink="/store-report-unit-issue-bill-item">store-report-unit-issue-bill-item</button>
      <button type="button" routerLink="/store-report-unit-issue-department">store-report-unit-issue-department</button>
      <button type="button" routerLink="/store-report-unit-issue-department-by-departmaent">store-report-unit-issue-department-by-departmaent</button>
      <button type="button" routerLink="/store-report-unit-issue-department-by-departmaent-item-vice">store-report-unit-issue-department-by-departmaent-item-vice</button>
      <button type="button" routerLink="/store-transfer-issued-list-not-approve-report">store-transfer-issued-list-not-approve-report</button>
      <button type="button" routerLink="/store-transfer-issued-list-report">store-transfer-issued-list-report</button>
      <button type="button" routerLink="/store-unit-report-by-item">store-unit-report-by-item</button>
      <button type="button" routerLink="/store-unit-report-by-item-1">store-unit-report-by-item-1</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:745: ajax_owner_not_emitted -->
    </form>
  `,
})
export class StoreReportsIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly commonReportApi: CommonReportApi,
    private readonly storeSaleReportApi: StoreSaleReportApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-reports-index-xhtml');
  }

  protected navigateToCashierDetailedReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.navigateToCashierDetailedReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/store-report-cashier-detailed-by-user');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToCashierDetailedReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected recreteModal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.commonReportApi.recreteModal().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('recreteModal', error);
        this.submitting.set(false);
      },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.storeSaleReportApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}

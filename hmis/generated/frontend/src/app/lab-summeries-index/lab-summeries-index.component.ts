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
import { InvestigationMonthSummeryOwnControllerSessionApi } from '../api/investigation-month-summery-own-controller-session.api';
import { LabBillWiseIncomeReportControllerApi } from '../api/lab-bill-wise-income-report-controller.api';
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';

@Component({
  selector: 'app-lab-summeries-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Lab Analytics</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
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
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Billed Institution</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Billed Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Reported Institution</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Reported Department</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="resetAllFiltersExceptDateRange()" [disabled]="submitting()">OPD Bill Items For Credit Companies</button>
                <button type="button" (click)="navigateToBillItemListForCreditCompany()" [disabled]="submitting()">OPD Bill Items For Credit Companies</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLabCancelledBillListFromLabAnalytics()" [disabled]="submitting()">List of Cancelled Lab Bills</button>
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
                <button type="button" (click)="navigateToLaborataryCardIncomeReportFromLabAnalytics()" [disabled]="submitting()">Laboratary Card Income Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToReport()" [disabled]="submitting()">Lab Bill-wise Income (A4)</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryTestWiseCountReportFromLabAnalytics()" [disabled]="submitting()">Test Wise Count Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics()" [disabled]="submitting()">Test Wise Count Report - DTO</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics()" [disabled]="submitting()">Test Wise Reagent Cost Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryIncomeReportFromLabAnalytics()" [disabled]="submitting()">Laboratary Income Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryInwardOrderReportFromLabAnalytics()" [disabled]="submitting()">Laboratory Order Report</button>
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaboratarySummaryFromLabAnalytics()" [disabled]="submitting()">Laboratory Summary</button>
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
                <button type="button" (click)="navigateToInvestigationPriceListFromLabAnalytics()" [disabled]="submitting()">Price List</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Billed Institution</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Billed Department</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Reported Institution</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="clearList()" [disabled]="submitting()">By Reported Department</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="resetAllFiltersExceptDateRange()" [disabled]="submitting()">OPD Bill Items For Credit Companies</button>
                <button type="button" (click)="navigateToBillItemListForCreditCompany()" [disabled]="submitting()">OPD Bill Items For Credit Companies</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLabCancelledBillListFromLabAnalytics()" [disabled]="submitting()">List of Cancelled Lab Bills</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryCardIncomeReportFromLabAnalytics()" [disabled]="submitting()">Laboratary Card Income Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <button type="button" (click)="navigateToReport()" [disabled]="submitting()">Lab Bill-wise Income (A4)</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryTestWiseCountReportFromLabAnalytics()" [disabled]="submitting()">Test Wise Count Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics()" [disabled]="submitting()">Test Wise Count Report - DTO</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics()" [disabled]="submitting()">Test Wise Reagent Cost Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryIncomeReportFromLabAnalytics()" [disabled]="submitting()">Laboratary Income Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaborataryInwardOrderReportFromLabAnalytics()" [disabled]="submitting()">Laboratory Order Report</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToLaboratarySummaryFromLabAnalytics()" [disabled]="submitting()">Laboratory Summary</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToInvestigationPriceListFromLabAnalytics()" [disabled]="submitting()">Price List</button>
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
              <div class="col-10"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/bill-item-list">bill-item-list</button>
      <button type="button" routerLink="/client-list">client-list</button>
      <button type="button" routerLink="/clinical-result-values">clinical-result-values</button>
      <button type="button" routerLink="/daily-inward-fee-summery">daily-inward-fee-summery</button>
      <button type="button" routerLink="/daily-inward-fee-summery-counts">daily-inward-fee-summery-counts</button>
      <button type="button" routerLink="/dto-patient-sample-list">dto-patient-sample-list</button>
      <button type="button" routerLink="/income-summery">income-summery</button>
      <button type="button" routerLink="/investigation-counts">investigation-counts</button>
      <button type="button" routerLink="/ix-count-by-billed-institution">ix-count-by-billed-institution</button>
      <button type="button" routerLink="/lab-daily-summary-by-department">lab-daily-summary-by-department</button>
      <button type="button" routerLink="/lab-daily-summary-by-department-dto">lab-daily-summary-by-department-dto</button>
      <button type="button" routerLink="/patient-sample-list">patient-sample-list</button>
      <button type="button" routerLink="/report-cancelled-bill-search">report-cancelled-bill-search</button>
      <button type="button" routerLink="/report-investigation-summery-by-date-inward-opd">report-investigation-summery-by-date-inward-opd</button>
      <button type="button" routerLink="/report-investigation-summery-by-feetype-with-credit">report-investigation-summery-by-feetype-with-credit</button>
      <button type="button" routerLink="/report-investigation-summery-by-inward">report-investigation-summery-by-inward</button>
      <button type="button" routerLink="/report-investigation-summery-by-inward-opd">report-investigation-summery-by-inward-opd</button>
      <button type="button" routerLink="/report-investigation-summery-by-inward-opd-count">report-investigation-summery-by-inward-opd-count</button>
      <button type="button" routerLink="/report-investigation-summery-by-regent-fee">report-investigation-summery-by-regent-fee</button>
      <button type="button" routerLink="/report-investigation-summery-by-regent-fee-by-pay-method">report-investigation-summery-by-regent-fee-by-pay-method</button>
      <button type="button" routerLink="/report-investigation-summery-by-regent-fee-with-credit">report-investigation-summery-by-regent-fee-with-credit</button>
      <button type="button" routerLink="/report-inward-service-detail-added-lab">report-inward-service-detail-added-lab</button>
      <button type="button" routerLink="/report-inward-service-detail-added-lab-fee-margin">report-inward-service-detail-added-lab-fee-margin</button>
      <button type="button" routerLink="/report-lab-bill-list">report-lab-bill-list</button>
      <button type="button" routerLink="/report-lab-by-billed-department">report-lab-by-billed-department</button>
      <button type="button" routerLink="/report-lab-by-billed-institution">report-lab-by-billed-institution</button>
      <button type="button" routerLink="/report-lab-by-collection-centre-investigation-count">report-lab-by-collection-centre-investigation-count</button>
      <button type="button" routerLink="/report-lab-by-collection-centre-investigation-count-summery">report-lab-by-collection-centre-investigation-count-summery</button>
      <button type="button" routerLink="/report-lab-by-date-summery">report-lab-by-date-summery</button>
      <button type="button" routerLink="/report-lab-by-date-summery-cash-credit">report-lab-by-date-summery-cash-credit</button>
      <button type="button" routerLink="/report-lab-by-date-summery-cash-credit-counts">report-lab-by-date-summery-cash-credit-counts</button>
      <button type="button" routerLink="/report-lab-by-date-summery-cash-credit-only-total">report-lab-by-date-summery-cash-credit-only-total</button>
      <button type="button" routerLink="/report-lab-by-date-summery-inward">report-lab-by-date-summery-inward</button>
      <button type="button" routerLink="/report-lab-by-refering-doctor-summery">report-lab-by-refering-doctor-summery</button>
      <button type="button" routerLink="/report-lab-by-reported-department">report-lab-by-reported-department</button>
      <button type="button" routerLink="/report-lab-by-reported-institution">report-lab-by-reported-institution</button>
      <button type="button" routerLink="/report-lab-collection-centre">report-lab-collection-centre</button>
      <button type="button" routerLink="/report-lab-collection-centre-summery">report-lab-collection-centre-summery</button>
      <button type="button" routerLink="/report-lab-report-cashier-detailed-by-department">report-lab-report-cashier-detailed-by-department</button>
      <button type="button" routerLink="/report-lab-report-investigation-summery-by-feetype">report-lab-report-investigation-summery-by-feetype</button>
      <button type="button" routerLink="/report-lab-report-lab-by-refering-doctor">report-lab-report-lab-by-refering-doctor</button>
      <button type="button" routerLink="/report-lab-report-opd-service-summery">report-lab-report-opd-service-summery</button>
      <button type="button" routerLink="/report-opd-service-summery-by-bill-types">report-opd-service-summery-by-bill-types</button>
      <button type="button" routerLink="/test-results-single">test-results-single</button>
      <button type="button" routerLink="/turn-over-time">turn-over-time</button>
      <button type="button" routerLink="/turn-over-time-bills">turn-over-time-bills</button>
      <!-- TODO(p:ajax event= process=accPanel) bound to offset:696: ajax_owner_not_emitted -->
    </form>
  `,
})
export class LabSummeriesIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly investigationMonthSummeryOwnControllerSessionApi: InvestigationMonthSummeryOwnControllerSessionApi,
    private readonly labBillWiseIncomeReportControllerApi: LabBillWiseIncomeReportControllerApi,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
  ) {}
  // TODO(nav): outcome "laboratory_all_income_summary?faces-redirect=true;" unresolved: unsupported_query_parameter (source: src/main/webapp/reportLab/lab_summeries_index.xhtml@45766)
  // TODO(nav): outcome "laboratory_all_income_summary?faces-redirect=true;" unresolved: unsupported_query_parameter (source: src/main/webapp/reportLab/lab_summeries_index.xhtml@89361)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-lab-summeries-index-xhtml');
  }

  protected clearList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.investigationMonthSummeryOwnControllerSessionApi.clearList().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('clearList', error);
        this.submitting.set(false);
      },
    });
  }

  protected resetAllFiltersExceptDateRange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: laborataryReportController.resetAllFiltersExceptDateRange
    // business logic not yet extracted for resetAllFiltersExceptDateRange — see eir::uir's module docs
    console.warn("resetAllFiltersExceptDateRange: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToBillItemListForCreditCompany(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToBillItemListForCreditCompany().subscribe({
      next: () => {
        void this.router.navigateByUrl('/credit-company-bill-item-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBillItemListForCreditCompany', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLabCancelledBillListFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLabCancelledBillListFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-cancelled-bill-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLabCancelledBillListFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaborataryCardIncomeReportFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaborataryCardIncomeReportFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/laboratary-card-income-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaborataryCardIncomeReportFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.labBillWiseIncomeReportControllerApi.navigateToReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-bill-wise-income');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaborataryTestWiseCountReportFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaborataryTestWiseCountReportFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/test-wise-count');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaborataryTestWiseCountReportFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/test-wise-count-dto');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaborataryTestWiseCountReportDtoFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/test-wise-regent-cost-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaborataryTestWiseRegentCostReportFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaborataryIncomeReportFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaborataryIncomeReportFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/laboratary-income-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaborataryIncomeReportFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaborataryInwardOrderReportFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaborataryInwardOrderReportFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/lab-inward-order-report');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaborataryInwardOrderReportFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToLaboratarySummaryFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToLaboratarySummaryFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/laboratary-summary');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLaboratarySummaryFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInvestigationPriceListFromLabAnalytics(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.laborataryReportControllerApi.navigateToInvestigationPriceListFromLabAnalytics().subscribe({
      next: () => {
        void this.router.navigateByUrl('/investigation-price-list');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInvestigationPriceListFromLabAnalytics', error);
        this.submitting.set(false);
      },
    });
  }
}

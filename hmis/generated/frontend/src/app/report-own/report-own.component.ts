import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { CommonReportApi } from '../api/common-report.api';
import { MdReportControllerApi } from '../api/md-report-controller.api';
import { QuickBookReportControllerApi } from '../api/quick-book-report-controller.api';

@Component({
  selector: 'app-report-own',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Institution Report</span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-3">
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Day-End Detailed Report</button>
                <button type="button" (click)="recreteModal()" [disabled]="submitting()">Day-End Detailed By Bill Type</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Report By Bill (OPD)</button>
                <button type="button" (click)="makeNull()" [disabled]="submitting()">Report By Item (OPD)</button>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="navigateToCoveringLetterBatch()" [disabled]="submitting()">Covering Letters (Multiple Bills)</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" (click)="listnerReportNameChange()" [disabled]="submitting()">QB Day Income Report </button>
                <button type="button" (click)="listnerReportNameChange()" [disabled]="submitting()">Item To Export Report </button>
              </div>
              <div class="col-md-9"></div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/channel-report-all-bills-for-vat">channel-report-all-bills-for-vat</button>
      <button type="button" routerLink="/credit-bill-all">credit-bill-all</button>
      <button type="button" routerLink="/inward-report-bht-inward-vat">inward-report-bht-inward-vat</button>
      <button type="button" routerLink="/inward-search-balance-payment-1">inward-search-balance-payment-1</button>
      <button type="button" routerLink="/report-cash-category-with-pro-day">report-cash-category-with-pro-day</button>
      <button type="button" routerLink="/report-cash-category-with-pro-day-dto">report-cash-category-with-pro-day-dto</button>
      <button type="button" routerLink="/report-cash-category-with-pro-month">report-cash-category-with-pro-month</button>
      <button type="button" routerLink="/report-cash-category-without-pro-day">report-cash-category-without-pro-day</button>
      <button type="button" routerLink="/report-cash-category-without-pro-month">report-cash-category-without-pro-month</button>
      <button type="button" routerLink="/report-cash-catogory-summery">report-cash-catogory-summery</button>
      <button type="button" routerLink="/report-credit-category">report-credit-category</button>
      <button type="button" routerLink="/report-institution-detailed-by-bill-type">report-institution-detailed-by-bill-type</button>
      <button type="button" routerLink="/report-institution-detailed-institution">report-institution-detailed-institution</button>
      <button type="button" routerLink="/report-institution-report-opd-bills-for-vat">report-institution-report-opd-bills-for-vat</button>
      <button type="button" routerLink="/report-institution-report-opd-service-summery">report-institution-report-opd-service-summery</button>
      <button type="button" routerLink="/report-investigation-service-summery">report-investigation-service-summery</button>
      <button type="button" routerLink="/report-inward-service-detail-added">report-inward-service-detail-added</button>
      <button type="button" routerLink="/report-inward-service-detail-discharged">report-inward-service-detail-discharged</button>
      <button type="button" routerLink="/report-inward-service-summery-by-category-added">report-inward-service-summery-by-category-added</button>
      <button type="button" routerLink="/report-inward-service-summery-by-category-discharged">report-inward-service-summery-by-category-discharged</button>
      <button type="button" routerLink="/report-md-opd-bill">report-md-opd-bill</button>
      <button type="button" routerLink="/report-md-opd-item">report-md-opd-item</button>
      <button type="button" routerLink="/report-opd-cash-credit-by-institution">report-opd-cash-credit-by-institution</button>
      <button type="button" routerLink="/report-opd-credit-bill-by-credit-company-with-letter">report-opd-credit-bill-by-credit-company-with-letter</button>
      <button type="button" routerLink="/report-opd-daily-summery-credit-department">report-opd-daily-summery-credit-department</button>
      <button type="button" routerLink="/report-opd-daily-summery-credit-department-by-bill">report-opd-daily-summery-credit-department-by-bill</button>
      <button type="button" routerLink="/report-opd-investigation-summery-by-category">report-opd-investigation-summery-by-category</button>
      <button type="button" routerLink="/report-opd-pharmacy-staff-welfare">report-opd-pharmacy-staff-welfare</button>
      <button type="button" routerLink="/report-opd-pharmacy-staff-welfare-payments">report-opd-pharmacy-staff-welfare-payments</button>
      <button type="button" routerLink="/report-opd-pharmacy-staff-welfare-payments-summary">report-opd-pharmacy-staff-welfare-payments-summary</button>
      <button type="button" routerLink="/report-opd-pharmacy-staff-welfare-summary">report-opd-pharmacy-staff-welfare-summary</button>
      <button type="button" routerLink="/report-opd-service-summery-by-category">report-opd-service-summery-by-category</button>
      <button type="button" routerLink="/report-staff-welfare">report-staff-welfare</button>
      <!-- TODO(p:ajax event= process=&#64;this) bound to offset:738: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ReportOwnComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly commonReportApi: CommonReportApi,
    private readonly mdReportControllerApi: MdReportControllerApi,
    private readonly quickBookReportControllerApi: QuickBookReportControllerApi,
  ) {}
  // TODO(nav): outcome "/qbReports/report_qb_day_income_with_out_professional" unresolved: target_view_not_captured (source: src/main/webapp/reportInstitution/report_own.xhtml@9910)
  // TODO(nav): outcome "/qbReports/report_qb_item_list" unresolved: target_view_not_captured (source: src/main/webapp/reportInstitution/report_own.xhtml@10192)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-institution-report-own-xhtml');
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
    this.mdReportControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCoveringLetterBatch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: coveringLetterController.navigateToCoveringLetterBatch
    // business logic not yet extracted for navigateToCoveringLetterBatch — see eir::uir's module docs
    console.warn("navigateToCoveringLetterBatch: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /covering-letter-batch; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/reportInstitution/report_own.xhtml)
    this.submitting.set(false);
  }

  protected listnerReportNameChange(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.quickBookReportControllerApi.listnerReportNameChange().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('listnerReportNameChange', error);
        this.submitting.set(false);
      },
    });
  }
}

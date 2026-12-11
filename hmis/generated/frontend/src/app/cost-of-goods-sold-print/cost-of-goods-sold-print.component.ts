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
import { PharmacyReportControllerApi } from '../api/pharmacy-report-controller.api';

@Component({
  selector: 'app-cost-of-goods-sold-print',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
      <!-- TODO(widget): output bound to pharmacyReportController.institution.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
      <!-- TODO(widget): output bound to pharmacyReportController.site.name not emitted: endpoint_not_available -->
            <!-- TODO(ui_text): static_attribute_not_carried:rendered -->
      <!-- TODO(widget): output bound to pharmacyReportController.department.name not emitted: endpoint_not_available -->
            <div class="text-center" style="font-size:11px; margin-top:5px;">
              Item :
              <!-- TODO(ui_text): text_expression_not_carried -->
              | From Date :
              <span>{{ displayValues.fromDate }}</span>
              | To Date :
              <span>{{ displayValues.toDate }}</span>
            </div>
            <div class="text-center" style="font-size:11px; margin-top:5px;">
              Department Type :
              <span>{{ displayValues.departmentTypeFilterValue }}</span>
            </div>
            <div class="text-center" style="font-weight:700; font-size:13px; margin-top:5px;"> Cost Of Goods Sold Report </div>
          </div>
          <table style="margin-top:10px;">
            <thead>
              <tr>
                <th style="width:40%;">Type</th>
                <th style="width:20%; text-align:right;">Purchase Value</th>
                <th style="width:20%; text-align:right;">Cost Value</th>
                <th style="width:20%; text-align:right;">Retail Value</th>
              </tr>
            </thead>
            <tbody>
              <!-- TODO(widget): ui:repeat bound to pharmacyReportController.cogsRows.entrySet not emitted: repeat_source_unproven -->
            </tbody>
          </table>
        </div>
      }
      <button type="button" routerLink="/cost-of-goods-sold">cost-of-goods-sold</button>
    </form>
  `,
})
export class CostOfGoodsSoldPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; departmentTypeFilterValue: string } = { fromDate: '', toDate: '', departmentTypeFilterValue: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyReportController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyReportControllerApi: PharmacyReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inventory-reports-cost-of-goods-sold-print-xhtml');
    this.pharmacyReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.fromDate', error); },
    });
    this.pharmacyReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyReportController.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyReportController.toDate', error); },
    });
  }
}

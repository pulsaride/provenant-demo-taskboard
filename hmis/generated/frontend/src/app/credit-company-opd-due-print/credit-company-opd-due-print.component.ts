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
import { CreditCompanyDueControllerApi } from '../api/credit-company-due-controller.api';

@Component({
  selector: 'app-credit-company-opd-due-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 16px;"><!-- TODO(ui_text): text_expression_not_carried --></div>
            <div class="text-center" style="font-size:10px; margin-top:5px;">
              From Date :
              <span>{{ displayValues.fromDate }}</span>
              | To Date :
              <span>{{ displayValues.toDate }}</span>
            </div>
            <div class="text-center mb-1" style="font-size:10px;"> Bill Type : <!-- TODO(ui_text): text_expression_not_carried --></div>
            <div class="d-flex justify-content-center text-5 gap-2 mb-2" style="font-weight: 700; font-size: 12px;"> Opd Credit DUE Report </div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width: 32mm; font-weight: 700; text-align: center;"> Bill No </th>
                  <th style="width: 17mm;font-weight: 700; text-align: center;"> Policy No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Ref No </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Client Name </th>
                  <th style="width: 12mm; font-weight: 700; text-align: center;"> Bill Date </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Billed Amount </th>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Refund Amount </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Paid Amount </th>
                  <th style="width: 17mm; font-weight: 700; text-align: center;"> Due Amount </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to creditCompanyDueController.items not emitted: endpoint_not_available -->
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/credit-company-opd-due">credit-company-opd-due</button>
    </form>
  `,
})
export class CreditCompanyOpdDuePrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected creditCompanyDueController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly creditCompanyDueControllerApi: CreditCompanyDueControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-credit-credit-company-opd-due-print-xhtml');
    this.creditCompanyDueControllerApi.getFromDate().subscribe({
      next: (value) => { this.creditCompanyDueController.fromDate = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.fromDate', error); },
    });
    this.creditCompanyDueControllerApi.getToDate().subscribe({
      next: (value) => { this.creditCompanyDueController.toDate = value;  },
      error: (error: unknown) => { console.error('creditCompanyDueController.toDate', error); },
    });
  }
}

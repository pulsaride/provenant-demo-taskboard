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
import { LaborataryReportControllerApi } from '../api/laboratary-report-controller.api';
import { LaborataryReportControllerBillLightsView } from '../api/models';

@Component({
  selector: 'app-credit-company-bill-item-list-print',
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
        <div class="ui-panel w-100">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                Laboratory Bill Item List For Credit Company Print
                <div class="d-flex gap-2"><!-- TODO(ui_text): command_text_not_carried --><!-- TODO(ui_text): command_text_not_carried --></div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div class="paper">
              <div class="header">
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 22px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> Laboratory Bill Item List For Credit Company </div>
                <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 600; font-size: 15px;"> <!-- TODO(widget): output bound to laborataryReportController.creditCompany.name not emitted: endpoint_not_available --> </div>
                <div class="d-flex justify-content-center mt-2" style=" font-size: 12px;">
                  <div class="d-flex gap-3">
                    From Date
                    <span>{{ displayValues.fromDate }}</span>
                  </div>
                  <div class="d-flex gap-3">
                    To Date
                    <span>{{ displayValues.toDate }}</span>
                  </div>
                  <div></div>
                </div>
                <div class="d-flex justify-content-between mt-2 w-100 gap-2" style=" font-size: 16px;" id="toinsdept">
                  <div class="d-flex gap-2"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.toInstitution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.toDepartment.name not emitted: endpoint_not_available --> </div>
                </div>
              </div>
              <div>
                <table>
                  <thead>
                    <tr>
                      <th style="width: 10mm; font-weight: 700;"> No </th>
                      <th style="width: 30mm;font-weight: 700;"> Bill No </th>
                      <th style="width: 20mm; font-weight: 700; text-align: left;"> Date </th>
                      <th style="width: 78mm; font-weight: 700; text-align: left;"> Patient Name </th>
                      <th style="width: 22mm; font-weight: 700; text-align: left;"> Age / Sex </th>
                      <th style="width: 138mm; font-weight: 700; text-align: left;"> Investigations </th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (bill of laborataryReportController.billLights; track $index) {
                      <tr>
                        <td style="width: 10mm;"><!-- TODO(ui_text): text_expression_not_carried --></td>
                        <td style="width: 30mm; text-align: left;"> {{ bill.billNo }} </td>
                        <td style="width: 20mm; text-align: left;"><!-- TODO(ui_text): cell_value_type_not_proven:Date --></td>
                        <td style="width: 78mm; text-align: left;"> {{ bill.patientName }} </td>
                        <td style="width: 22mm; text-align: left;"> {{ bill.patientAge }} </td>
                        <td style="width: 137mm; text-align: left;"> {{ bill.billItemNames }} </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/credit-company-bill-item-list" [queryParams]="conversation.carried()">credit-company-bill-item-list</button>
    </form>
  `,
})
export class CreditCompanyBillItemListPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected laborataryReportController: { fromDate: string | null; toDate: string | null; billLights: LaborataryReportControllerBillLightsView[] } = { fromDate: null, toDate: null, billLights: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly laborataryReportControllerApi: LaborataryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-credit-company-bill-item-list-print-xhtml');
    this.laborataryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.laborataryReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.fromDate', error); },
    });
    this.laborataryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.laborataryReportController.toDate = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.toDate', error); },
    });
    this.laborataryReportControllerApi.getBillLights().subscribe({
      next: (value) => { this.laborataryReportController.billLights = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.billLights', error); },
    });
  }
}

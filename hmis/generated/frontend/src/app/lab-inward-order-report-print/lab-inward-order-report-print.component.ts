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

@Component({
  selector: 'app-lab-inward-order-report-print',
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
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 24px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;margin-top: 5px"> Laboratory Order Report <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.department.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center mt-2" style=" font-size: 12px;">
              <div class="d-flex gap-3">
                From Date:
                <span>{{ displayValues.fromDate }}</span>
              </div>
              <div class="d-flex gap-3">
                To Date:
                <span>{{ displayValues.toDate }}</span>
              </div>
              <div></div>
            </div>
            <div class="d-flex justify-content-between mt-2 w-100 gap-2" style=" font-size: 16px;" id="toinsdept">
              <div class="d-flex gap-2"><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.toInstitution.name not emitted: endpoint_not_available --> <!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(ui_text): conditional_rendering:expression_not_modelled --><!-- TODO(widget): output bound to laborataryReportController.toDepartment.name not emitted: endpoint_not_available --> </div>
            </div>
          </div>
          <div>
            <table id="tbl">
              <thead>
                <tr>
                  <th style="text-align: center"> Investigation </th>
                  <th style="text-align: center; width: 23mm!important;"> Hos. Fee </th>
                  <th style="text-align: center; width: 19mm!important;"> Reagent Fee </th>
                  <th style="text-align: center; width: 19mm!important;"> Other Fee </th>
                  <th style="text-align: center; width: 23mm!important;"> Net Total </th>
                  <th style="text-align: center; width: 19mm!important;"> Discount </th>
                  <th style="text-align: center; width: 19mm!important;"> Service Charge </th>
                </tr>
              </thead>
              <tbody>
      <!-- TODO(widget): ui:repeat bound to laborataryReportController.bundle.rows not emitted: endpoint_not_available -->
              </tbody>
              <tfoot>
                <tr>
                  <td style="font-weight: bold; margin-left: 2mm;"> Total </td>
                  <td style="text-align: right; font-weight: bold; width: 19mm!important;">
                    <span>{{ displayValues.totalHospitalFee }}</span>
                  </td>
                  <td style="text-align: right; font-weight: bold; width: 19mm!important;">
                    <span>{{ displayValues.totalReagentFee }}</span>
                  </td>
                  <td style="text-align: right; font-weight: bold; width: 19mm!important;">
                    <span>{{ displayValues.totalOtherFee }}</span>
                  </td>
                  <td style="text-align: right; font-weight: bold; width: 25mm!important;">
                    <span>{{ displayValues.totalNetTotal }}</span>
                  </td>
                  <td style="text-align: right; font-weight: bold; width: 19mm!important;">
                    <span>{{ displayValues.totalDiscount }}</span>
                  </td>
                  <td style="text-align: right; font-weight: bold; width: 19mm!important;">
                    <span>{{ displayValues.totalServiceCharge }}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-inward-order-report" [queryParams]="conversation.carried()">lab-inward-order-report</button>
    </form>
  `,
})
export class LabInwardOrderReportPrintComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalHospitalFee: number; totalReagentFee: number; totalOtherFee: number; totalNetTotal: number; totalDiscount: number; totalServiceCharge: number } = { fromDate: '', toDate: '', totalHospitalFee: 0, totalReagentFee: 0, totalOtherFee: 0, totalNetTotal: 0, totalDiscount: 0, totalServiceCharge: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected laborataryReportController: { fromDate: string | null; toDate: string | null; totalHospitalFee: number | null; totalReagentFee: number | null; totalOtherFee: number | null; totalNetTotal: number | null; totalDiscount: number | null; totalServiceCharge: number | null } = { fromDate: null, toDate: null, totalHospitalFee: null, totalReagentFee: null, totalOtherFee: null, totalNetTotal: null, totalDiscount: null, totalServiceCharge: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-lab-inward-order-report-print-xhtml');
    this.laborataryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.laborataryReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.fromDate', error); },
    });
    this.laborataryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.laborataryReportController.toDate = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.toDate', error); },
    });
    this.laborataryReportControllerApi.getTotalHospitalFee().subscribe({
      next: (value) => { this.laborataryReportController.totalHospitalFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalHospitalFee', error); },
    });
    this.laborataryReportControllerApi.getTotalReagentFee().subscribe({
      next: (value) => { this.laborataryReportController.totalReagentFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalReagentFee', error); },
    });
    this.laborataryReportControllerApi.getTotalOtherFee().subscribe({
      next: (value) => { this.laborataryReportController.totalOtherFee = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalOtherFee', error); },
    });
    this.laborataryReportControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.laborataryReportController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalNetTotal', error); },
    });
    this.laborataryReportControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.laborataryReportController.totalDiscount = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalDiscount', error); },
    });
    this.laborataryReportControllerApi.getTotalServiceCharge().subscribe({
      next: (value) => { this.laborataryReportController.totalServiceCharge = value;  },
      error: (error: unknown) => { console.error('laborataryReportController.totalServiceCharge', error); },
    });
  }
}

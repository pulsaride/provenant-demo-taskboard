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
import { AdmissionCategoryWiseAdmissionReportControllerApi } from '../api/admission-category-wise-admission-report-controller.api';
import { AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView } from '../api/models';

@Component({
  selector: 'app-admission-category-wise-admission-print-view',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <div class="paper">
          <div class="header">
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 18px;"> <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available --> </div>
            <div class="d-flex justify-content-center text-5 gap-2" style="font-weight: 700; font-size: 16px;"> Admission Category Wise Admission Report </div>
            <div class="d-flex justify-content-center m-3">
              <table class="report-header-table" style="font-size:10px; width:85%;">
                <tbody>
                  <tr>
                    <td class="label"><span class="label">Admission From Date:</span></td>
                    <td class="value">
                      <span>{{ displayValues.fromDate }}</span>
                    </td>
                    <td class="label"><span class="label">Admission To Date:</span></td>
                    <td class="value">
                      <span>{{ displayValues.toDate }}</span>
                    </td>
                    <td class="label"><span class="label">Admission Category:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  <tr>
                    <td class="label"><span class="label">Discharge From Date:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Discharge To Date:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Admission Status:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  <tr>
                    <td class="label"><span class="label">Institution:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Site:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Department:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  <tr>
                    <td class="label"><span class="label">Consultant:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Sponsor:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Payment Method:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                  <tr>
                    <td class="label"><span class="label">Invoice Approved From:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Invoice Approved To:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                    <td class="label"><span class="label">Total Records:</span></td>
                    <td class="value"><!-- TODO(ui_text): text_expression_not_carried --></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>BHT</th>
                <th>Patient Name</th>
                <th>Admission Category</th>
                <th>Advance</th>
                <th>Professional Fees</th>
                <th>Hospital Amount</th>
                <th>Sponsor Amount</th>
                <th>Patient Amount</th>
                <th>Discount</th>
                <th>Invoice Amount</th>
                <th>Bill Balance</th>
                <th>Patient Balance</th>
              </tr>
            </thead>
            <tbody>
              @for (row of admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList; track $index) {
                <tr>
                  <td>
                      {{ $index + 1 }}
                  </td>
                  <td>
                      {{ row.bhtNo }}
                  </td>
                  <td>
                      {{ row.patientName }}
                  </td>
                  <td>
                      {{ row.categoryName }}
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                  <td>
                      <!-- TODO(ui_text): cell_value_type_not_proven:double -->
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
      <button type="button" routerLink="/admission-category-wise-admission" [queryParams]="conversation.carried()">admission-category-wise-admission</button>
    </form>
  `,
})
export class AdmissionCategoryWiseAdmissionPrintViewComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected admissionCategoryWiseAdmissionReportController: { fromDate: string | null; toDate: string | null; admissionCategoryWiseAdmissionList: AdmissionCategoryWiseAdmissionReportControllerAdmissionCategoryWiseAdmissionListView[] } = { fromDate: null, toDate: null, admissionCategoryWiseAdmissionList: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionCategoryWiseAdmissionReportControllerApi: AdmissionCategoryWiseAdmissionReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-reports-inpatient-reports-admission-category-wise-admission-print-view-xhtml');
    this.admissionCategoryWiseAdmissionReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.fromDate = value;  },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.fromDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getToDate().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.toDate = value;  },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.toDate', error); },
    });
    this.admissionCategoryWiseAdmissionReportControllerApi.getAdmissionCategoryWiseAdmissionList().subscribe({
      next: (value) => { this.admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList = value;  },
      error: (error: unknown) => { console.error('admissionCategoryWiseAdmissionReportController.admissionCategoryWiseAdmissionList', error); },
    });
  }
}

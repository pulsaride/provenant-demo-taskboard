import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { InwardReportControllerBhtApi } from '../api/inward-report-controller-bht.api';
import { UserSettingsControllerApi } from '../api/user-settings-controller.api';

@Component({
  selector: 'app-inward-professional-payment-report-dto',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-growl ui-widget" id="professionalPaymentReportGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label class="m-2">&#160;&#160;&#160;Inpatient Professional Payment Report</label></span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <div class="row">
              <div class="col-2">
                <label for="professionalPaymentReportType">Report Type</label>
                <select id="professionalPaymentReportType" formControlName="professionalPaymentReportType">
                  <option value="summary">Summary</option>
                  <option value="detailed">Detailed</option>
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentReportType not reproduced: class -->
                <label for="professionalPaymentSearchMode" class="mt-2 d-block">Search By</label>
                <select id="professionalPaymentSearchMode" formControlName="professionalPaymentSearchMode">
                  <option value="dateRange">Date Range</option>
                  <option value="bhtRange">BHT Range</option>
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentSearchMode not reproduced: class -->
                <!-- TODO(ui_text): panel_group_attribute:id -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="professionalPaymentDateBasis" formControlName="professionalPaymentDateBasis">
                  <option value="admission">Admission Date</option>
                  <option value="discharge">Discharge Date</option>
                  <option value="finalBillCreated">Final Bill Created Date</option>
                  <option value="feeAdded">Professional Fee Added Date</option>
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentDateBasis not reproduced: class -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="fromDate" type="text" formControlName="fromDate" />
                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="toDate" type="text" formControlName="toDate" />
                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="admissionFromForProfessionalPaymentReport" type="text" formControlName="admissionFromForProfessionalPaymentReport" />
                <!-- TODO(widget-attributes): attributes bound to admissionFromForProfessionalPaymentReport not reproduced: class, inputStyleClass -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="admissionToForProfessionalPaymentReport" type="text" formControlName="admissionToForProfessionalPaymentReport" />
                <!-- TODO(widget-attributes): attributes bound to admissionToForProfessionalPaymentReport not reproduced: class, inputStyleClass -->
                <label for="professionalPaymentInstitution" class="mt-2 d-block">Institution</label>
                <select id="professionalPaymentInstitution" formControlName="professionalPaymentInstitution" (change)="ajax_professionalPaymentInstitution_valueChange()">
                  <option [ngValue]="null">All Institutions</option>
                  @for (item of companiesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentInstitution not reproduced: autoWidth, class, filter, filterMatchMode -->
                <label for="professionalPaymentSite" class="mt-2 d-block">Site</label>
                <select id="professionalPaymentSite" formControlName="professionalPaymentSite" (change)="ajax_professionalPaymentSite_valueChange()">
                  <option [ngValue]="null">All Sites</option>
                  @for (item of sitesOptions(); track $index) {
                    <option [ngValue]="item.value">{{ item.label }}</option>
                  }
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentSite not reproduced: autoWidth, class, filter, filterMatchMode -->
                <label for="professionalPaymentDepartment" class="mt-2 d-block">Department</label>
                <select id="professionalPaymentDepartment" formControlName="professionalPaymentDepartment" (change)="ajax_professionalPaymentDepartment_valueChange()">
                  <option [ngValue]="null">All Departments</option>
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentDepartment not reproduced: autoWidth, class, filter, filterMatchMode -->
                <label for="professionalPaymentAdmissionType" class="mt-2 d-block">Admission Type</label>
                <select id="professionalPaymentAdmissionType" formControlName="professionalPaymentAdmissionType">
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to professionalPaymentAdmissionType not reproduced: class -->
                <div class="mt-2">
                  <label for="onlyAdmissionsWithoutProfessionalFees" class="mx-1"> List admissions without any professional fees</label>
                  <input id="onlyAdmissionsWithoutProfessionalFees" type="checkbox" formControlName="onlyAdmissionsWithoutProfessionalFees" />
                </div>
                <button type="button" (click)="navigateToInwardProfessionalPaymentReport()" [disabled]="submitting()">Search </button>
              </div>
              <div class="col-10">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="downloadProfessionalPaymentSummaryExcel()" [disabled]="submitting()">Excel</button>
                <button type="button" (click)="downloadProfessionalPaymentSummaryPdf()" [disabled]="submitting()">PDF</button>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummaryBhtNoVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummaryBhtNoVisible" />
      <label for="inwardProfessionalPaymentSummaryBhtNoVisible">BHT Number</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummaryAdmittedVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummaryAdmittedVisible" />
      <label for="inwardProfessionalPaymentSummaryAdmittedVisible">Admitted</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummaryDischargedVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummaryDischargedVisible" />
      <label for="inwardProfessionalPaymentSummaryDischargedVisible">Discharged</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummaryFinalBillNoVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummaryFinalBillNoVisible" />
      <label for="inwardProfessionalPaymentSummaryFinalBillNoVisible">Final Bill Number</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummaryConsultantVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummaryConsultantVisible" />
      <label for="inwardProfessionalPaymentSummaryConsultantVisible">Consultant</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummarySpecialityVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummarySpecialityVisible" />
      <label for="inwardProfessionalPaymentSummarySpecialityVisible">Speciality</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummarySumAddedFeeVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummarySumAddedFeeVisible" />
      <label for="inwardProfessionalPaymentSummarySumAddedFeeVisible">Sum Added Fee</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentSummarySumPaidFeeVisible" type="checkbox" formControlName="inwardProfessionalPaymentSummarySumPaidFeeVisible" />
      <label for="inwardProfessionalPaymentSummarySumPaidFeeVisible">Sum Paid Fee</label>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to inwardReportControllerBht.admissionFromForProfessionalPaymentReport.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardReportControllerBht.admissionToForProfessionalPaymentReport.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to inwardReportControllerBht.professionalPaymentReportGroups not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <button type="button" (click)="downloadProfessionalPaymentDetailedExcel()" [disabled]="submitting()">Excel</button>
                <button type="button" (click)="downloadProfessionalPaymentDetailedPdf()" [disabled]="submitting()">PDF</button>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedBhtNoVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedBhtNoVisible" />
      <label for="inwardProfessionalPaymentDetailedBhtNoVisible">BHT Number</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedAdmittedVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedAdmittedVisible" />
      <label for="inwardProfessionalPaymentDetailedAdmittedVisible">Admitted</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedDischargedVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedDischargedVisible" />
      <label for="inwardProfessionalPaymentDetailedDischargedVisible">Discharged</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedFinalBillNoVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedFinalBillNoVisible" />
      <label for="inwardProfessionalPaymentDetailedFinalBillNoVisible">Final Bill Number</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedConsultantVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedConsultantVisible" />
      <label for="inwardProfessionalPaymentDetailedConsultantVisible">Consultant</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedSpecialityVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedSpecialityVisible" />
      <label for="inwardProfessionalPaymentDetailedSpecialityVisible">Speciality</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedAddedFeeDateVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedAddedFeeDateVisible" />
      <label for="inwardProfessionalPaymentDetailedAddedFeeDateVisible">Added Fee Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedAddedFeeValueVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedAddedFeeValueVisible" />
      <label for="inwardProfessionalPaymentDetailedAddedFeeValueVisible">Added Fee Value</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedPaidDateVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedPaidDateVisible" />
      <label for="inwardProfessionalPaymentDetailedPaidDateVisible">Paid Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedPaidBillNumberVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedPaidBillNumberVisible" />
      <label for="inwardProfessionalPaymentDetailedPaidBillNumberVisible">Paid Bill Number</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedPaidFeeValueVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedPaidFeeValueVisible" />
      <label for="inwardProfessionalPaymentDetailedPaidFeeValueVisible">Paid Fee Value</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="inwardProfessionalPaymentDetailedCommentsVisible" type="checkbox" formControlName="inwardProfessionalPaymentDetailedCommentsVisible" />
      <label for="inwardProfessionalPaymentDetailedCommentsVisible">Comments (Print Only)</label>
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
                <span>{{ displayValues.fromDate }}</span>
                <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to inwardReportControllerBht.admissionFromForProfessionalPaymentReport.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardReportControllerBht.admissionToForProfessionalPaymentReport.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to inwardReportControllerBht.professionalPaymentReportGroups not emitted: endpoint_not_available -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= update=rangeInputs) bound to professionalPaymentSearchMode: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummaryBhtNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummaryAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummaryDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummaryFinalBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummaryConsultantVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummarySpecialityVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummarySumAddedFeeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=summaryTbl panelSummaryColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentSummarySumPaidFeeVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedBhtNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedAdmittedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedDischargedVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedFinalBillNoVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedConsultantVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedSpecialityVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedAddedFeeDateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedAddedFeeValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedPaidDateVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedPaidBillNumberVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedPaidFeeValueVisible: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= update=detailedTbl panelDetailedColumnToggler professionalPaymentReportGrowl) bound to inwardProfessionalPaymentDetailedCommentsVisible: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class InwardProfessionalPaymentReportDtoComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    professionalPaymentReportType: [''],
    professionalPaymentSearchMode: [''],
    professionalPaymentDateBasis: [''],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionFromForProfessionalPaymentReport: [''],
    admissionToForProfessionalPaymentReport: [''],
    professionalPaymentInstitution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    professionalPaymentSite: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    professionalPaymentDepartment: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    professionalPaymentAdmissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    onlyAdmissionsWithoutProfessionalFees: [false],
    inwardProfessionalPaymentSummaryBhtNoVisible: [false],
    inwardProfessionalPaymentSummaryAdmittedVisible: [false],
    inwardProfessionalPaymentSummaryDischargedVisible: [false],
    inwardProfessionalPaymentSummaryFinalBillNoVisible: [false],
    inwardProfessionalPaymentSummaryConsultantVisible: [false],
    inwardProfessionalPaymentSummarySpecialityVisible: [false],
    inwardProfessionalPaymentSummarySumAddedFeeVisible: [false],
    inwardProfessionalPaymentSummarySumPaidFeeVisible: [false],
    inwardProfessionalPaymentDetailedBhtNoVisible: [false],
    inwardProfessionalPaymentDetailedAdmittedVisible: [false],
    inwardProfessionalPaymentDetailedDischargedVisible: [false],
    inwardProfessionalPaymentDetailedFinalBillNoVisible: [false],
    inwardProfessionalPaymentDetailedConsultantVisible: [false],
    inwardProfessionalPaymentDetailedSpecialityVisible: [false],
    inwardProfessionalPaymentDetailedAddedFeeDateVisible: [false],
    inwardProfessionalPaymentDetailedAddedFeeValueVisible: [false],
    inwardProfessionalPaymentDetailedPaidDateVisible: [false],
    inwardProfessionalPaymentDetailedPaidBillNumberVisible: [false],
    inwardProfessionalPaymentDetailedPaidFeeValueVisible: [false],
    inwardProfessionalPaymentDetailedCommentsVisible: [false],
  });


  protected inwardReportControllerBht: { professionalPaymentReportType: string | null; professionalPaymentSearchMode: string | null; professionalPaymentDateBasis: string | null; fromDate: string | null; toDate: string | null; onlyAdmissionsWithoutProfessionalFees: boolean | null } = { professionalPaymentReportType: null, professionalPaymentSearchMode: null, professionalPaymentDateBasis: null, fromDate: null, toDate: null, onlyAdmissionsWithoutProfessionalFees: null };

  protected userSettingsController: { inwardProfessionalPaymentSummaryBhtNoVisible: boolean | null; inwardProfessionalPaymentSummaryAdmittedVisible: boolean | null; inwardProfessionalPaymentSummaryDischargedVisible: boolean | null; inwardProfessionalPaymentSummaryFinalBillNoVisible: boolean | null; inwardProfessionalPaymentSummaryConsultantVisible: boolean | null; inwardProfessionalPaymentSummarySpecialityVisible: boolean | null; inwardProfessionalPaymentSummarySumAddedFeeVisible: boolean | null; inwardProfessionalPaymentSummarySumPaidFeeVisible: boolean | null; inwardProfessionalPaymentDetailedBhtNoVisible: boolean | null; inwardProfessionalPaymentDetailedAdmittedVisible: boolean | null; inwardProfessionalPaymentDetailedDischargedVisible: boolean | null; inwardProfessionalPaymentDetailedFinalBillNoVisible: boolean | null; inwardProfessionalPaymentDetailedConsultantVisible: boolean | null; inwardProfessionalPaymentDetailedSpecialityVisible: boolean | null; inwardProfessionalPaymentDetailedAddedFeeDateVisible: boolean | null; inwardProfessionalPaymentDetailedAddedFeeValueVisible: boolean | null; inwardProfessionalPaymentDetailedPaidDateVisible: boolean | null; inwardProfessionalPaymentDetailedPaidBillNumberVisible: boolean | null; inwardProfessionalPaymentDetailedPaidFeeValueVisible: boolean | null; inwardProfessionalPaymentDetailedCommentsVisible: boolean | null } = { inwardProfessionalPaymentSummaryBhtNoVisible: null, inwardProfessionalPaymentSummaryAdmittedVisible: null, inwardProfessionalPaymentSummaryDischargedVisible: null, inwardProfessionalPaymentSummaryFinalBillNoVisible: null, inwardProfessionalPaymentSummaryConsultantVisible: null, inwardProfessionalPaymentSummarySpecialityVisible: null, inwardProfessionalPaymentSummarySumAddedFeeVisible: null, inwardProfessionalPaymentSummarySumPaidFeeVisible: null, inwardProfessionalPaymentDetailedBhtNoVisible: null, inwardProfessionalPaymentDetailedAdmittedVisible: null, inwardProfessionalPaymentDetailedDischargedVisible: null, inwardProfessionalPaymentDetailedFinalBillNoVisible: null, inwardProfessionalPaymentDetailedConsultantVisible: null, inwardProfessionalPaymentDetailedSpecialityVisible: null, inwardProfessionalPaymentDetailedAddedFeeDateVisible: null, inwardProfessionalPaymentDetailedAddedFeeValueVisible: null, inwardProfessionalPaymentDetailedPaidDateVisible: null, inwardProfessionalPaymentDetailedPaidBillNumberVisible: null, inwardProfessionalPaymentDetailedPaidFeeValueVisible: null, inwardProfessionalPaymentDetailedCommentsVisible: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly inwardReportControllerBhtApi: InwardReportControllerBhtApi,
    private readonly userSettingsControllerApi: UserSettingsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inward-professional-payment-report-dto-xhtml');
    this.inwardReportControllerBhtApi.getProfessionalPaymentReportType().subscribe({
      next: (value) => { this.inwardReportControllerBht.professionalPaymentReportType = value; if (value != null) { this.form.patchValue({ professionalPaymentReportType: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.professionalPaymentReportType', error); },
    });
    this.inwardReportControllerBhtApi.getProfessionalPaymentSearchMode().subscribe({
      next: (value) => { this.inwardReportControllerBht.professionalPaymentSearchMode = value; if (value != null) { this.form.patchValue({ professionalPaymentSearchMode: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.professionalPaymentSearchMode', error); },
    });
    this.inwardReportControllerBhtApi.getProfessionalPaymentDateBasis().subscribe({
      next: (value) => { this.inwardReportControllerBht.professionalPaymentDateBasis = value; if (value != null) { this.form.patchValue({ professionalPaymentDateBasis: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.professionalPaymentDateBasis', error); },
    });
    this.inwardReportControllerBhtApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportControllerBht.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.fromDate', error); },
    });
    this.inwardReportControllerBhtApi.getToDate().subscribe({
      next: (value) => { this.inwardReportControllerBht.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportControllerBht.toDate', error); },
    });
    this.inwardReportControllerBhtApi.getOnlyAdmissionsWithoutProfessionalFees().subscribe({
      next: (value) => { this.inwardReportControllerBht.onlyAdmissionsWithoutProfessionalFees = value; /* TODO(read): scalar_control_not_proven: inwardReportControllerBht.onlyAdmissionsWithoutProfessionalFees */ },
      error: (error: unknown) => { console.error('inwardReportControllerBht.onlyAdmissionsWithoutProfessionalFees', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummaryBhtNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummaryBhtNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummaryBhtNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummaryBhtNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummaryAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummaryAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummaryAdmittedVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummaryAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummaryDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummaryDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummaryDischargedVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummaryDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummaryFinalBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummaryFinalBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummaryFinalBillNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummaryFinalBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummaryConsultantVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummaryConsultantVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummaryConsultantVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummaryConsultantVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummarySpecialityVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummarySpecialityVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummarySpecialityVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummarySpecialityVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummarySumAddedFeeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummarySumAddedFeeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummarySumAddedFeeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummarySumAddedFeeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentSummarySumPaidFeeVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentSummarySumPaidFeeVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentSummarySumPaidFeeVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentSummarySumPaidFeeVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedBhtNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedBhtNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedBhtNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedBhtNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedAdmittedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedAdmittedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedAdmittedVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedAdmittedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedDischargedVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedDischargedVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedDischargedVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedDischargedVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedFinalBillNoVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedFinalBillNoVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedFinalBillNoVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedFinalBillNoVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedConsultantVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedConsultantVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedConsultantVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedConsultantVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedSpecialityVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedSpecialityVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedSpecialityVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedSpecialityVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedAddedFeeDateVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedAddedFeeDateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedAddedFeeDateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedAddedFeeDateVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedAddedFeeValueVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedAddedFeeValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedAddedFeeValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedAddedFeeValueVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedPaidDateVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedPaidDateVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedPaidDateVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedPaidDateVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedPaidBillNumberVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedPaidBillNumberVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedPaidBillNumberVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedPaidBillNumberVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedPaidFeeValueVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedPaidFeeValueVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedPaidFeeValueVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedPaidFeeValueVisible', error); },
    });
    this.userSettingsControllerApi.getInwardProfessionalPaymentDetailedCommentsVisible().subscribe({
      next: (value) => { this.userSettingsController.inwardProfessionalPaymentDetailedCommentsVisible = value; /* TODO(read): scalar_control_not_proven: userSettingsController.inwardProfessionalPaymentDetailedCommentsVisible */ },
      error: (error: unknown) => { console.error('userSettingsController.inwardProfessionalPaymentDetailedCommentsVisible', error); },
    });
  }

  protected navigateToInwardProfessionalPaymentReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/reports/inward_professional_payment_report_dto.xhtml)
    // TODO(nav): outcome "/inward/reports/inward_professional_payment_report_dto?faces-redirect=true" -> /inward-professional-payment-report-dto; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/reports/inward_professional_payment_report_dto.xhtml)
    this.inwardReportControllerBhtApi.navigateToInwardProfessionalPaymentReport().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInwardProfessionalPaymentReport', error);
        this.submitting.set(false);
      },
    });
  }

  protected downloadProfessionalPaymentSummaryExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inwardReportControllerBht.downloadProfessionalPaymentSummaryExcel
    // business logic not yet extracted for downloadProfessionalPaymentSummaryExcel — see eir::uir's module docs
    console.warn("downloadProfessionalPaymentSummaryExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadProfessionalPaymentSummaryPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inwardReportControllerBht.downloadProfessionalPaymentSummaryPdf
    // business logic not yet extracted for downloadProfessionalPaymentSummaryPdf — see eir::uir's module docs
    console.warn("downloadProfessionalPaymentSummaryPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadProfessionalPaymentDetailedExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inwardReportControllerBht.downloadProfessionalPaymentDetailedExcel
    // business logic not yet extracted for downloadProfessionalPaymentDetailedExcel — see eir::uir's module docs
    console.warn("downloadProfessionalPaymentDetailedExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected downloadProfessionalPaymentDetailedPdf(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: inwardReportControllerBht.downloadProfessionalPaymentDetailedPdf
    // business logic not yet extracted for downloadProfessionalPaymentDetailedPdf — see eir::uir's module docs
    console.warn("downloadProfessionalPaymentDetailedPdf: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_professionalPaymentInstitution_valueChange(): void {
    if (this.form.controls['professionalPaymentInstitution'].invalid) {
      this.form.controls['professionalPaymentInstitution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportControllerBht.clearProfessionalPaymentDepartment
  }

  protected ajax_professionalPaymentSite_valueChange(): void {
    if (this.form.controls['professionalPaymentSite'].invalid) {
      this.form.controls['professionalPaymentSite'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardReportControllerBht.clearProfessionalPaymentDepartment
  }

  protected ajax_professionalPaymentDepartment_valueChange(): void {
    if (this.form.controls['professionalPaymentDepartment'].invalid) {
      this.form.controls['professionalPaymentDepartment'].markAsTouched();
      return;
    }
  }
}

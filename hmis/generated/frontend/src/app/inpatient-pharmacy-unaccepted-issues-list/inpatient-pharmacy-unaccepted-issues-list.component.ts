import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { InwardPharmacyEncounterReportControllerApi } from '../api/inward-pharmacy-encounter-report-controller.api';

@Component({
  selector: 'app-inpatient-pharmacy-unaccepted-issues-list',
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
        <div class="ui-growl ui-widget" id="inpatientPharmacyUnacceptedIssuesGrowl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center w-100">
                <div class="d-flex align-items-center gap-2"><label>Pharmacy Issues Awaiting Ward Acceptance</label></div>
                <div class="d-flex gap-2">
                  <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToAdmissionProfile()" [disabled]="submitting()">Inpatient Dashboard </button>
                </div>
                <div class="d-flex gap-2">
                  <button type="button" class="ui-button-secondary" (click)="navigateToInpatientPharmacyUnacceptedIssuesList()" [disabled]="submitting()">Refresh </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <!-- TODO(ui_text): command_text_not_carried -->
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): html_element_not_carried:style -->
            <div class="row">
              <div class="col-3">
                <div class="m-1">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <div class="row">
                    <div class="col-md-5"><label>Name</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to inwardPharmacyEncounterReportController.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Gender</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to inwardPharmacyEncounterReportController.patientEncounter.patient.person.sex not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Age</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to inwardPharmacyEncounterReportController.patientEncounter.patient.person.ageAsString not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Mobile No.</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to inwardPharmacyEncounterReportController.patientEncounter.patient.person.mobile not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>Phone No.</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(widget): output bound to inwardPharmacyEncounterReportController.patientEncounter.patient.person.phone not emitted: endpoint_not_available --></div>
                    <div class="col-md-5"><label>NIC</label></div>
                    <div class="col-md-1 justify-content-end d-flex"><label class="mx-2">:</label></div>
                    <div class="col-md-6"><!-- TODO(ui_text): text_expression_not_carried --></div>
                  </div>
                </div>
                <div class="m-1"><!-- TODO(ui_text): component_library_not_modelled --></div>
              </div>
              <div class="col-9">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Pharmacy Issues Awaiting Ward Acceptance</label></span></div>
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to inwardPharmacyEncounterReportController.unacceptedIssueBillsToPatientEncounter not emitted: table_attributes_unsupported (column:headerText) -->
                    <div class="d-flex justify-content-end p-2">
                      <label>Total Net: </label>
                      <span>{{ displayValues.unacceptedIssueBillsToPatientEncounterNetTotal }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/ward-pharmacy-reprint-bht-issue-bill-reprint">ward-pharmacy-reprint-bht-issue-bill-reprint</button>
    </form>
  `,
})
export class InpatientPharmacyUnacceptedIssuesListComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { unacceptedIssueBillsToPatientEncounterNetTotal: number } = { unacceptedIssueBillsToPatientEncounterNetTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected inwardPharmacyEncounterReportController: { unacceptedIssueBillsToPatientEncounterNetTotal: number | null } = { unacceptedIssueBillsToPatientEncounterNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly inwardPharmacyEncounterReportControllerApi: InwardPharmacyEncounterReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-reports-inpatient-pharmacy-unaccepted-issues-list-xhtml');
    this.inwardPharmacyEncounterReportControllerApi.getUnacceptedIssueBillsToPatientEncounterNetTotal().subscribe({
      next: (value) => { this.inwardPharmacyEncounterReportController.unacceptedIssueBillsToPatientEncounterNetTotal = value;  },
      error: (error: unknown) => { console.error('inwardPharmacyEncounterReportController.unacceptedIssueBillsToPatientEncounterNetTotal', error); },
    });
  }

  protected navigateToAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/reports/inpatient_pharmacy_unaccepted_issues_list.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToAdmissionProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientPharmacyUnacceptedIssuesList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/inward/reports/inpatient_pharmacy_unaccepted_issues_list.xhtml)
    // TODO(nav): outcome "/inward/reports/inpatient_pharmacy_unaccepted_issues_list?faces-redirect=true" -> /inpatient-pharmacy-unaccepted-issues-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/reports/inpatient_pharmacy_unaccepted_issues_list.xhtml)
    this.inwardPharmacyEncounterReportControllerApi.navigateToInpatientPharmacyUnacceptedIssuesList().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientPharmacyUnacceptedIssuesList', error);
        this.submitting.set(false);
      },
    });
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientInvestigationControllerApi } from '../api/patient-investigation-controller.api';

@Component({
  selector: 'app-clinical-result-values',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Investigation Results</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Date From</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Date To</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>ID From</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromId" type="text" formControlName="fromId" />
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>ID To</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toId" type="text" formControlName="toId" />
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell">
      <!-- TODO(widget): call bound to patientInvestigationController.fillPatientReportItemValues not emitted: endpoint_not_available -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Passed Time</label></td>
                  <td class="ui-panelgrid-cell"><!-- TODO(ui_text): text_expression_not_carried --></td>
                </tr>
              </tbody>
            </table>
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientReportItemValues not emitted: endpoint_not_available -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ClinicalResultValuesComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromId: [0],
    toId: [0],
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null; fromId: number | null; toId: number | null } = { fromDate: null, toDate: null, fromId: null, toId: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientInvestigationControllerApi: PatientInvestigationControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-lab-clinical-result-values-xhtml');
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toDate */ },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
    this.patientInvestigationControllerApi.getFromId().subscribe({
      next: (value) => { this.patientInvestigationController.fromId = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.fromId */ },
      error: (error: unknown) => { console.error('patientInvestigationController.fromId', error); },
    });
    this.patientInvestigationControllerApi.getToId().subscribe({
      next: (value) => { this.patientInvestigationController.toId = value; /* TODO(read): scalar_control_not_proven: patientInvestigationController.toId */ },
      error: (error: unknown) => { console.error('patientInvestigationController.toId', error); },
    });
  }
}

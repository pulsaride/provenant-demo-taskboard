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
  selector: 'app-test-results-single',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Results - Single Test</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid alignTop" style="width: 100%;">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Filters</span></div>
                      <div class="ui-panel-content">
                        <table class="ui-panelgrid">
                          <tbody>
                            <tr>
                              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                              <td class="ui-panelgrid-cell"><!-- TODO(ui_text): command_text_not_carried --></td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>From</label></td>
                              <td class="ui-panelgrid-cell">
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="fromDate" type="text" formControlName="fromDate" />
                                <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
                              </td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>To</label></td>
                              <td class="ui-panelgrid-cell">
                                <!-- TODO(ui_text): label_not_extracted -->
                                <input id="toDate" type="text" formControlName="toDate" />
                                <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
                              </td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Report</label></td>
                              <td class="ui-panelgrid-cell">
                                <!-- TODO(widget): p:autoComplete bound to currentInvestigation not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
                                <!-- TODO(ui_text): output_label_text_not_carried -->
                                <!-- TODO(ui_text): output_label_text_not_carried -->
                                <!-- TODO(ui_text): output_label_text_not_carried -->
                                <!-- TODO(ui_text): output_label_text_not_carried -->
                              </td>
                            </tr>
                            <tr>
                              <td class="ui-panelgrid-cell"><label>Test</label></td>
                              <td class="ui-panelgrid-cell"></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                  <td class="ui-panelgrid-cell">
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Results</span></div>
                      <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to patientInvestigationController.patientReportItemValues not emitted: endpoint_not_available -->
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt update=:#&#123;p:resolveFirstComponentWithId(&#39;dtbItem&#39;,view).clientId&#125;) bound to investigationItemController.currentInvestigation: ajax_owner_not_emitted -->
    </form>
  `,
})
export class TestResultsSingleComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected patientInvestigationController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-report-lab-test-results-single-xhtml');
    this.patientInvestigationControllerApi.getFromDate().subscribe({
      next: (value) => { this.patientInvestigationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.fromDate', error); },
    });
    this.patientInvestigationControllerApi.getToDate().subscribe({
      next: (value) => { this.patientInvestigationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('patientInvestigationController.toDate', error); },
    });
  }
}

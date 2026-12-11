import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientHistoryControllerApi } from '../api/patient-history-controller.api';
import { PatientHistoryControllerInvestigationsView, PatientHistoryControllerServiceView, PatientHistoryControllerTimedItemsView } from '../api/models';

@Component({
  selector: 'app-inward-patient-history',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Search Patient</span></div>
          <div class="ui-panel-content">
            <!-- TODO(widget): p:autoComplete bound to searchedPatient not emitted: entity_converter_not_proven:source_shape -->
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.nameWithTitle }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.sex }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.dob }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.address }}</span>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to patientHistoryController.patientEncounters not emitted: endpoint_not_available -->
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                @for (ins of patientHistoryController.investigations; track $index) {
                  <tr>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                @for (se of patientHistoryController.service; track $index) {
                  <tr>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
          <div class="ui-panel-content">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                @for (ts of patientHistoryController.timedItems; track $index) {
                  <tr>
                    <td>
                        <!-- TODO(ui_text): cell_value_type_not_proven:Date -->
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=acPt update=panSearch invest encounter serv tserv) bound to patientHistoryController.searchedPatient: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardPatientHistoryComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; sex: unknown; dob: string; address: string } = { nameWithTitle: '', sex: null, dob: '', address: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected patientHistoryController: { investigations: PatientHistoryControllerInvestigationsView[]; service: PatientHistoryControllerServiceView[]; timedItems: PatientHistoryControllerTimedItemsView[] } = { investigations: [], service: [], timedItems: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientHistoryControllerApi: PatientHistoryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-patient-history-xhtml');
    this.patientHistoryControllerApi.getInvestigations().subscribe({
      next: (value) => { this.patientHistoryController.investigations = value;  },
      error: (error: unknown) => { console.error('patientHistoryController.investigations', error); },
    });
    this.patientHistoryControllerApi.getService().subscribe({
      next: (value) => { this.patientHistoryController.service = value;  },
      error: (error: unknown) => { console.error('patientHistoryController.service', error); },
    });
    this.patientHistoryControllerApi.getTimedItems().subscribe({
      next: (value) => { this.patientHistoryController.timedItems = value;  },
      error: (error: unknown) => { console.error('patientHistoryController.timedItems', error); },
    });
  }
}

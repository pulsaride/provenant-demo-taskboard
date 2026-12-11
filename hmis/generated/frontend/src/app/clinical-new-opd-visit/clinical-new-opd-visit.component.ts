import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';

@Component({
  selector: 'app-clinical-new-opd-visit',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div>
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <span>{{ displayValues.createdAt }}</span>
                <!-- TODO(ui_text): output_label_text_not_carried -->
                <table>
                  <tbody>
                    <tr>
                      <td>
                        <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save Visit</button>
                      </td>
                      <td>
                        <button type="button" (click)="issueItems()" [disabled]="submitting()">Pharmacy Issue</button>
                      </td>
                      <td>
                        <button type="button" (click)="issueServices()" [disabled]="submitting()">Services/Investigation</button>
                      </td>
                      <td><!-- TODO(ui_text): command_text_not_carried --></td>
                      <td><!-- TODO(ui_text): command_text_not_carried --></td>
                      <td>
                        <button type="button" (click)="backToStartingEncounter()" [disabled]="submitting()">Back to Previous Visit</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <table class="alignTop">
              <tbody>
                <tr>
                  <td>
                    <div class="ui-panel alignTop">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title"> Prescreption <!-- TODO(ui_text): command_text_not_carried --></span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(widget): p:inputTextarea bound to comments not emitted: widget_attributes_unsupported (completeMethod, minQueryLength, queryDelay) -->
                      </div>
                    </div>
                    <div class="ui-panel alignTop">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Diagnosis</span></div>
                      <div class="ui-panel-content">
                        <table class="alignTop">
                          <tbody>
                            <tr>
                              <td>
                                <table class="alignTop">
                                  <tbody>
                                    <tr>
                                      <td>
                                        <!-- TODO(widget): p:autoComplete bound to diagnosis not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                                      </td>
                                    </tr>
                                    <tr>
                                      <td>
                                        <button type="button" (click)="addDx()" [disabled]="submitting()">Add Diagnosis </button>
                                      </td>
                                    </tr>
                                    <tr>
                                      <td>
                                        <!-- TODO(ui_text): label_not_extracted -->
                                        <textarea id="diagnosisComments" formControlName="diagnosisComments"></textarea>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <tr>
                              <td>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.current.diagnosis not emitted: endpoint_not_available -->
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </td>
                  <td>
                    <!-- TODO(ui_text): layout_incomplete_row -->
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Patient Details</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_incomplete_row -->
                        <label>Name</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="name" type="text" formControlName="name" />
                        <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
                        <label>Date of Birth</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="dob" type="text" formControlName="dob" />
                        <!-- TODO(widget-attributes): attributes bound to dob not reproduced: navigator, pattern -->
                        <label>Address</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <textarea id="address" formControlName="address"></textarea>
                        <label>Age</label>
                        <span>{{ displayValues.age }}</span>
                        <label>Picture</label>
                        <span>{{ displayValues.baImage }}</span>
                        <label>Sex</label>
                        <span>{{ displayValues.sex }}</span>
                        <label>Patient Comments</label>
                        <!-- TODO(ui_text): label_not_extracted -->
                        <textarea id="comments" formControlName="comments"></textarea>
                        <button type="button" (click)="updatePerson()" [disabled]="submitting()">Update Patient</button>
                      </div>
                    </div>
                    <div class="ui-panel alignTop">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Investigations</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(widget): p:dataTable bound to patientEncounterController.currentPatientInvestigations not emitted: repeat_source_unproven -->
                      </div>
                    </div>
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Channellings</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(widget): p:dataTable bound to patientEncounterController.currentChannelBills not emitted: repeat_source_unproven -->
                      </div>
                    </div>
                    <div class="ui-panel alignTop">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Past Visits</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(widget): p:dataTable bound to patientEncounterController.currentPatientEncounters not emitted: repeat_source_unproven -->
                      </div>
                    </div>
                    <div class="ui-panel">
                      <div class="ui-panel-titlebar"><span class="ui-panel-title">Billings</span></div>
                      <div class="ui-panel-content">
                        <!-- TODO(widget): p:dataTable bound to patientEncounterController.currentPatientBills not emitted: repeat_source_unproven -->
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
      <button type="button" routerLink="/clinical-queue">clinical-queue</button>
      <button type="button" routerLink="/lab-patient-report">lab-patient-report</button>
      <button type="button" routerLink="/lab-patient-report-print">lab-patient-report-print</button>
      <button type="button" routerLink="/single-worksheet">single-worksheet</button>
      <!-- TODO(f:ajax event=keyup process=txtComments) bound to patientEncounterController.current.comments: ajax_owner_not_emitted -->
      <!-- TODO(p:commandLink event=action process=btnSample update=tblBills) bound to patientInvestigationController.markAsSampled: ajax_process_target_unresolved:btnSample -->
      <!-- TODO(p:commandLink event=action process=btnReceive update=tblBills) bound to patientInvestigationController.markAsReceived: ajax_process_target_unresolved:btnReceive -->
    </form>
  `,
})
export class ClinicalNewOpdVisitComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { createdAt: string; age: string; baImage: unknown; sex: unknown } = { createdAt: '', age: '', baImage: null, sex: null };
  protected readonly form = this.fb.nonNullable.group({
    diagnosisComments: [''],
    name: [''],
    dob: [null as string | null],
    address: [''],
    comments: [''],
  });


  protected patientEncounterController: { diagnosisComments: string | null } = { diagnosisComments: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
  ) {}
  // TODO(nav): outcome "clinical_patient_for_receptionist" unresolved: target_view_not_captured (source: src/main/webapp/clinical/clinical_new_opd_visit.xhtml@1974)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method enterNewReportFormat(path, path): argument binding unproven, no call emitted (source: src/main/webapp/clinical/clinical_new_opd_visit.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-clinical-clinical-new-opd-visit-xhtml');
    this.patientEncounterControllerApi.getDiagnosisComments().subscribe({
      next: (value) => { this.patientEncounterController.diagnosisComments = value; if (value != null) { this.form.patchValue({ diagnosisComments: value }); } },
      error: (error: unknown) => { console.error('patientEncounterController.diagnosisComments', error); },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected issueItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.issueItems
    // business logic not yet extracted for issueItems — see eir::uir's module docs
    console.warn("issueItems: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/clinical/clinical_new_opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected issueServices(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.issueServices
    // business logic not yet extracted for issueServices — see eir::uir's module docs
    console.warn("issueServices: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/clinical/clinical_new_opd_visit.xhtml)
    this.submitting.set(false);
  }

  protected backToStartingEncounter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.backToStartingEncounter
    // business logic not yet extracted for backToStartingEncounter — see eir::uir's module docs
    console.warn("backToStartingEncounter: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addDx(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.addDx
    // business logic not yet extracted for addDx — see eir::uir's module docs
    console.warn("addDx: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updatePerson(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.updatePerson
    // business logic not yet extracted for updatePerson — see eir::uir's module docs
    console.warn("updatePerson: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

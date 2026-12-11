import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { PatientControllerApi } from '../api/patient-controller.api';
import { PatientEncounterControllerApi } from '../api/patient-encounter-controller.api';
import { PracticeBookingControllerApi } from '../api/practice-booking-controller.api';
import { PatientEncounterControllerChannelBillsView, PatientEncounterControllerOpdBillsView, PatientEncounterControllerPatientProceduresView } from '../api/models';

@Component({
  selector: 'app-emr-patient-profile',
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
        <div class="ui-growl ui-widget" id="msg">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <button type="button" (click)="navigateToEmrEditPatient()" [disabled]="submitting()">Edit</button>
        <button type="button" (click)="navigateToNewOpdVisitFromSearch()" [disabled]="submitting()">OPD Visit</button>
        <button type="button" (click)="navigateToCapturePatientPhoto()" [disabled]="submitting()">Profile Picture</button>
        <button type="button" (click)="navigateToNewDataEntryForm()" [disabled]="submitting()">Data Entry</button>
        <button type="button" (click)="navigateToOpdBilling()" [disabled]="submitting()">OPD Billing</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToPharamecyBilling()" [disabled]="submitting()">Pharmacy Billing</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Dashboard</button>
        <button type="button" (click)="navigateToInpatientDashboard()" [disabled]="submitting()">Inpatient Dashboard</button>
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Lookup</button>
        <div class="row">
          <div class="col-3 ">
            <div class="ui-panel">
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><i class="fas fa-user"></i>&ngsp;<label class="mx-2 mt-2">Patient Details</label></span></div>
              <div class="ui-panel-content">
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(widget): p:graphicImage bound to image not emitted: widget_not_proven -->
                <!-- TODO(ui_text): component_library_not_modelled -->
              </div>
            </div>
          </div>
          <div class="col-3">
            <div class="ui-panel">
              <!-- TODO(ui_text): layout_id_not_carried -->
              <div class="ui-panel-titlebar"><span class="ui-panel-title"><i class="fas fa-hospital-user"></i>&ngsp;<label class="mx-2 mt-2">Queue</label></span></div>
              <div class="ui-panel-content">
                <div class="row">
                  <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                  <label>Date</label>
                  <!-- TODO(widget): p:calendar bound to sessionDate not emitted: widget_type_unproven (inputStyleClass) -->
                  <label>Speciality</label>
                  <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
                  <label>Doctor</label>
                  <!-- TODO(widget): p:autoComplete bound to doctor not emitted: entity_converter_not_proven:source_shape -->
                  <button type="button" (click)="addToQueue()" [disabled]="submitting()">Add </button>
                </div>
      <!-- TODO(widget): p:dataTable bound to practiceBookingController.billSessions not emitted: table_attributes_unsupported (selection, selectionMode) -->
              </div>
            </div>
          </div>
          <div class="col-6">
            <div class="row">
              <div class="col-12">
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:force_selection_absent -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="stringValue" type="text" formControlName="stringValue" class="w-100" placeholder="Details" />
                <button type="button" (click)="addPatientDiagnosis()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.patientDiagnoses not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="dose" type="text" formControlName="dose" class="flex-grow-1" placeholder="Dose" />
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="doseUnit" formControlName="doseUnit">
                  <option [ngValue]="null">Select</option>
                  <!-- TODO(options): not emitted: item_attributes_unsupported -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to doseUnit not reproduced: class -->
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="frequencyUnit" formControlName="frequencyUnit">
                  <option [ngValue]="null">Select</option>
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to frequencyUnit not reproduced: class -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="duration" type="text" formControlName="duration" placeholder="Duration" />
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="durationUnit" formControlName="durationUnit">
                  <option [ngValue]="null">Select</option>
                  <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to durationUnit not reproduced: class -->
                <button type="button" (click)="addPatientMedicine()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.patientMedicines not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:force_selection_absent -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="stringValue" type="text" formControlName="stringValue" class="w-100" placeholder="Details" />
                <button type="button" (click)="addPatientProcedure()" [disabled]="submitting()">Add</button>
                <table>
                  <thead>
                    <tr>
                      <th>Procedure</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (pr of patientEncounterController.patientProcedures; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to patientEncounterController.patientProcedures not emitted: not_modelled_in_repeat -->
                            <span title="Delete">
      <!-- TODO(widget): p:command bound to removePatientProcedure not emitted: command_script_not_carried:onclick -->
                              <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener -->
                            </span>
                        </td>
                        <td>
                            {{ pr.stringValue }}
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <!-- TODO(ui_text): label_not_extracted -->
                <select id="clinicalFindingValueType" formControlName="clinicalFindingValueType">
                  <!-- TODO(options): not emitted: literal_value_type_unproven -->
                  <!-- TODO(options): not emitted: literal_value_type_unproven -->
                  <!-- TODO(options): not emitted: literal_value_type_unproven -->
                  <!-- TODO(options): not emitted: literal_value_type_unproven -->
                </select>
                <!-- TODO(widget-attributes): attributes bound to clinicalFindingValueType not reproduced: class -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:force_selection_absent -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="allergyTextInput" type="text" formControlName="allergyTextInput" class="w-100" />
                <!-- TODO(widget-attributes): attributes bound to allergyTextInput not reproduced: placeholder -->
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="allergyRemarkInput" type="text" formControlName="allergyRemarkInput" class="w-100" placeholder="Details" />
                <button type="button" (click)="addPatientAllergy()" [disabled]="submitting()">Add Allergy</button>
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.patientAllergies not emitted: endpoint_not_available -->
                <!-- TODO(ui_text): component_library_not_modelled -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.encounters not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.investigations not emitted: table_attributes_unsupported (rowIndexVar) -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.opdBills not emitted: table_attributes_unsupported (column:sortBy) -->
      <!-- TODO(widget): p:dataTable bound to patientEncounterController.channelBills not emitted: table_attributes_unsupported (column:sortBy) -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <button type="button" class="ui-button-info ui-button-sm" (click)="generatePatientJourneyTimeline()" [disabled]="submitting()">Generate</button>
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(widget): ui:repeat bound to patientEncounterController.opdVisitEvents not emitted: repeat_source_unproven -->
                <!-- TODO(widget): ui:repeat bound to patientEncounterController.admissionStartEvents not emitted: repeat_source_unproven -->
                <!-- TODO(widget): ui:repeat bound to patientEncounterController.admissionEndEvents not emitted: repeat_source_unproven -->
                <!-- TODO(widget): ui:repeat bound to patientEncounterController.labEvents not emitted: repeat_source_unproven -->
                <!-- TODO(widget): ui:repeat bound to patientEncounterController.surgeryEvents not emitted: repeat_source_unproven -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/lab-patient-report-print">lab-patient-report-print</button>
      <!-- TODO(f:ajax event=dateSelect listener=#&#123;practiceBookingController.listBillSessions&#125; process=&#64;this update=bSession) bound to practiceBookingController.sessionDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=acStaff) bound to practiceBookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;practiceBookingController.listBillSessions&#125; process=&#64;this update=bSession) bound to practiceBookingController.doctor: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-success event=action process=btnAddDx acDx txtDx update=tblDxx acDx txtDx) bound to patientEncounterController.addPatientDiagnosis: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink class=text-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this Diagnosis?&#39;))                                                                                            return false; process=btnDeleteDx update=tblDxx) bound to patientEncounterController.removePatientDiagnosis: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=acMedicine update=cmbDose) bound to pharmaceuticalItemController.completeItem: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-success event=action process=btnAddRx acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration update=tblRxx acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration) bound to patientEncounterController.addPatientMedicine: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink class=text-danger event=action onclick=if (!confirm(&#39;Are you sure you want to remove this medicine?&#39;))                                                                                                return false; process=btnDeleteRx update=tblRxx) bound to patientEncounterController.removePatientMedicine: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-success event=action process=btnAddPr acPr txtPr update=tblPrc acPr txtPr) bound to patientEncounterController.addPatientProcedure: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink class=text-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this Procedure?&#39;))                                                                                            return false; process=btnDeletePr update=tblPrc) bound to patientEncounterController.removePatientProcedure: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change process=&#64;this update=pnlAllergyEntry) bound to clinicalFindingValueType: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton class=mx-1 ui-button-success event=action process=btnAddAllergy selAllergyType pnlAllergyEntry update=tblAllergies selAllergyType pnlAllergyEntry :growl) bound to patientEncounterController.addPatientAllergy: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandLink class=text-danger event=action onclick=if (!confirm(&#39;Are you sure you want to delete this allergy?&#39;))                                                                                 return false; process=btnDeleteAllergy tblAllergies update=tblAllergies) bound to patientEncounterController.removePatientAllergy: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class EmrPatientProfileComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    stringValue: [''],
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    clinicalFindingValueType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    allergyTextInput: [''],
    allergyRemarkInput: [''],
  });


  protected patientEncounterController: { patientProcedures: PatientEncounterControllerPatientProceduresView[]; opdBills: PatientEncounterControllerOpdBillsView[]; channelBills: PatientEncounterControllerChannelBillsView[] } = { patientProcedures: [], opdBills: [], channelBills: [] };

  protected practiceBookingController: { sessionDate: string | null } = { sessionDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly patientEncounterControllerApi: PatientEncounterControllerApi,
    private readonly practiceBookingControllerApi: PracticeBookingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-emr-patient-profile-xhtml');
    this.practiceBookingControllerApi.getSessionDate().subscribe({
      next: (value) => { this.practiceBookingController.sessionDate = value; /* TODO(read): scalar_control_not_proven: practiceBookingController.sessionDate */ },
      error: (error: unknown) => { console.error('practiceBookingController.sessionDate', error); },
    });
    this.patientEncounterControllerApi.getPatientProcedures().subscribe({
      next: (value) => { this.patientEncounterController.patientProcedures = value;  },
      error: (error: unknown) => { console.error('patientEncounterController.patientProcedures', error); },
    });
    this.patientEncounterControllerApi.getOpdBills().subscribe({
      next: (value) => { this.patientEncounterController.opdBills = value;  },
      error: (error: unknown) => { console.error('patientEncounterController.opdBills', error); },
    });
    this.patientEncounterControllerApi.getChannelBills().subscribe({
      next: (value) => { this.patientEncounterController.channelBills = value;  },
      error: (error: unknown) => { console.error('patientEncounterController.channelBills', error); },
    });
  }

  protected navigateToEmrEditPatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToEmrEditPatient().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/webapp-emr-patient');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToEmrEditPatient', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewOpdVisitFromSearch(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_profile.xhtml)
    this.patientControllerApi.navigateToNewOpdVisitFromSearch().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToNewOpdVisitFromSearch', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToCapturePatientPhoto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_profile.xhtml)
    this.patientControllerApi.navigateToCapturePatientPhoto().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToCapturePatientPhoto', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToNewDataEntryForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_profile.xhtml)
    this.patientControllerApi.navigateToNewDataEntryForm().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToNewDataEntryForm', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_profile.xhtml)
    this.patientControllerApi.navigateToOpdBilling().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToPharamecyBilling(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_profile.xhtml)
    this.patientControllerApi.navigateToPharamecyBilling().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToPharamecyBilling', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToOpdPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/emr/patient_profile.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToInpatientDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToInpatientDashboard().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/admission-profile');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToInpatientDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: opdBillController.navigateToSearchPatients
    // business logic not yet extracted for navigateToSearchPatients — see eir::uir's module docs
    console.warn("navigateToSearchPatients: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-patient-search; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/emr/patient_profile.xhtml)
    this.submitting.set(false);
  }

  protected addToQueue(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:sessionDate:widget_type_unproven: practiceBookingController.addToQueue
    // business logic not yet extracted for addToQueue — see eir::uir's module docs
    console.warn("addToQueue: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPatientDiagnosis(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.addPatientDiagnosis
    // business logic not yet extracted for addPatientDiagnosis — see eir::uir's module docs
    console.warn("addPatientDiagnosis: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPatientMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: patientEncounterController.addPatientMedicine
    // business logic not yet extracted for addPatientMedicine — see eir::uir's module docs
    console.warn("addPatientMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPatientProcedure(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.addPatientProcedure
    // business logic not yet extracted for addPatientProcedure — see eir::uir's module docs
    console.warn("addPatientProcedure: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addPatientAllergy(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientEncounterController.addPatientAllergy
    // business logic not yet extracted for addPatientAllergy — see eir::uir's module docs
    console.warn("addPatientAllergy: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected generatePatientJourneyTimeline(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientEncounterControllerApi.generatePatientJourneyTimeline().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_journeyChartContainer();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('generatePatientJourneyTimeline', error);
        this.submitting.set(false);
      },
    });
  }

  private reload_journeyChartContainer(): void {
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { InpatientClinicalDataControllerApi } from '../api/inpatient-clinical-data-controller.api';

@Component({
  selector: 'app-inward-clinical-assessment',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="row">
          <div class="col-12 px-4">
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="saveClinicalAssessment()" [disabled]="submitting()">Save</button>
            <button type="button" (click)="navigateToAssessmentListFromCapturePage()" [disabled]="submitting()">Back to Assessment List </button>
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
            <button type="button" (click)="toEmrPatientProfile()" [disabled]="submitting()">Patient History <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
            <button type="button" (click)="navigateToAssessmentInwardMedicines()" [disabled]="submitting()">Inward Medicines </button>
            <button type="button" (click)="navigateToAssessmentDischargeMedicines()" [disabled]="submitting()">Discharge Medicines </button>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:calendar bound to encounterDateTime not emitted: widget_type_unproven -->
        <!-- TODO(widget): p:inputTextarea bound to comments not emitted: widget_attributes_unsupported (completeMethod, minQueryLength) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="weight" type="text" formControlName="weight" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="height" type="text" formControlName="height" />
        <!-- TODO(widget): p:inputText bound to bmi not emitted: converter_number_unsupported (child:f:convertNumber) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="temperature" type="text" formControlName="temperature" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="sbp" type="text" formControlName="sbp" />
        <!-- TODO(widget-attributes): attributes bound to sbp not reproduced: maxlength -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="dbp" type="text" formControlName="dbp" />
        <!-- TODO(widget-attributes): attributes bound to dbp not reproduced: maxlength -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="pr" type="text" formControlName="pr" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="saturation" type="text" formControlName="saturation" />
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="respiratoryRate" type="text" formControlName="respiratoryRate" />
        <!-- TODO(widget): p:autoComplete bound to diagnosis not emitted: entity_converter_not_proven:source_shape -->
        <button type="button" (click)="addDx()" [disabled]="submitting()">addDx</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="diagnosisComments" formControlName="diagnosisComments" class="w-100"></textarea>
        <!-- TODO(widget-attributes): attributes bound to diagnosisComments not reproduced: autoResize -->
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.encounterDiagnoses not emitted: endpoint_not_available -->
        <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape -->
        <button type="button" (click)="addEncounterProcedure()" [disabled]="submitting()">addEncounterProcedure</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="lobValue" formControlName="lobValue" class="w-100"></textarea>
        <!-- TODO(widget-attributes): attributes bound to lobValue not reproduced: autoResize -->
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.encounterProcedures not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="planOfAction" formControlName="planOfAction" class="w-100" placeholder="Enter management plan, follow-up instructions, referrals, etc." rows="10"></textarea>
        <!-- TODO(widget-attributes): attributes bound to planOfAction not reproduced: autoResize -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
      <!-- TODO(f:ajax event=keyup process=&#64;this) bound to inpatientClinicalDataController.current.comments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtHt update=txtBmi) bound to height: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=acDx txtDx btnAddDx update=acDx txtDx gpDx :growl) bound to inpatientClinicalDataController.addDx: ajax_process_target_unresolved:acDx -->
      <!-- TODO(p:commandLink event=action process=clRemoveDx update=:#&#123;p:resolveFirstComponentWithId(&#39;gpDx&#39;,view).clientId&#125;) bound to inpatientClinicalDataController.removeEncounterDiagnoses: ajax_process_target_unresolved:clRemoveDx -->
      <!-- TODO(p:commandButton event=action process=acSx txtSx btnSx update=acSx txtSx gpSx :growl) bound to inpatientClinicalDataController.addEncounterProcedure: ajax_process_target_unresolved:acSx -->
      <!-- TODO(p:commandLink event=action process=btnRemoveSx update=:#&#123;p:resolveFirstComponentWithId(&#39;gpSx&#39;,view).clientId&#125;) bound to inpatientClinicalDataController.removeEncounterProcedure: ajax_process_target_unresolved:btnRemoveSx -->
    </form>
  `,
})
export class InwardClinicalAssessmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    weight: [0],
    height: [0],
    temperature: [0],
    sbp: [0],
    dbp: [0],
    pr: [0],
    saturation: [0],
    respiratoryRate: [0],
    diagnosisComments: [''],
    lobValue: [''],
    planOfAction: [''],
  });


  protected inpatientClinicalDataController: { diagnosisComments: string | null } = { diagnosisComments: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientClinicalDataControllerApi: InpatientClinicalDataControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-clinical-assessment-xhtml');
    this.inpatientClinicalDataControllerApi.getDiagnosisComments().subscribe({
      next: (value) => { this.inpatientClinicalDataController.diagnosisComments = value; if (value != null) { this.form.patchValue({ diagnosisComments: value }); } },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.diagnosisComments', error); },
    });
  }

  protected saveClinicalAssessment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:current.encounterDateTime:widget_type_unproven: inpatientClinicalDataController.saveClinicalAssessment
    // business logic not yet extracted for saveClinicalAssessment — see eir::uir's module docs
    console.warn("saveClinicalAssessment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /inward-clinical-assessment-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_clinical_assessment.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAssessmentListFromCapturePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inpatientClinicalDataController.navigateToAssessmentListFromCapturePage
    // business logic not yet extracted for navigateToAssessmentListFromCapturePage — see eir::uir's module docs
    console.warn("navigateToAssessmentListFromCapturePage: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /inward-clinical-assessment-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_clinical_assessment.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_assessment.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
  }

  protected toEmrPatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: patientController.toEmrPatientProfile
    // business logic not yet extracted for toEmrPatientProfile — see eir::uir's module docs
    console.warn("toEmrPatientProfile: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_assessment.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAssessmentInwardMedicines(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inpatientClinicalDataController.navigateToAssessmentInwardMedicines
    // business logic not yet extracted for navigateToAssessmentInwardMedicines — see eir::uir's module docs
    console.warn("navigateToAssessmentInwardMedicines: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_assessment.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAssessmentDischargeMedicines(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inpatientClinicalDataController.navigateToAssessmentDischargeMedicines
    // business logic not yet extracted for navigateToAssessmentDischargeMedicines — see eir::uir's module docs
    console.warn("navigateToAssessmentDischargeMedicines: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_assessment.xhtml)
    this.submitting.set(false);
  }

  protected addDx(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acDx: inpatientClinicalDataController.addDx
    // business logic not yet extracted for addDx — see eir::uir's module docs
    console.warn("addDx: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addEncounterProcedure(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acSx: inpatientClinicalDataController.addEncounterProcedure
    // business logic not yet extracted for addEncounterProcedure — see eir::uir's module docs
    console.warn("addEncounterProcedure: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

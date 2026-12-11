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
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-clinical-data',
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
            <button type="button" (click)="saveSelected()" [disabled]="submitting()">Save</button>
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
            <button type="button" (click)="navigateToPatientProfileFromAdmissionProfile()" [disabled]="submitting()">Patient Profile <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(widget): p:inputTextarea bound to comments not emitted: widget_attributes_unsupported (completeMethod, minQueryLength, queryDelay) -->
            <button type="button" (click)="createWtChart()" [disabled]="submitting()">Weight&#160;:&#160;</button>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="weight" type="text" formControlName="weight" />
            <label>&#160;kg</label>
            <label>Height&#160;:&#160;</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="height" type="text" formControlName="height" />
            <label>&#160;cm</label>
            <button type="button" (click)="createBpChart()" [disabled]="submitting()">BP&#160;:&#160;</button>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="sbp" type="text" formControlName="sbp" />
            <!-- TODO(widget-attributes): attributes bound to sbp not reproduced: maxlength -->
            <label>/</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="dbp" type="text" formControlName="dbp" />
            <!-- TODO(widget-attributes): attributes bound to dbp not reproduced: maxlength -->
            <label>&#160;mmHg</label>
            <label>BMI&#160;:&#160;</label>
            <!-- TODO(widget): p:inputText bound to bmi not emitted: converter_number_unsupported (child:f:convertNumber) -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape -->
            <button type="button" (click)="addEncounterInvestigation()" [disabled]="submitting()">addEncounterInvestigation</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="lobValue" type="text" formControlName="lobValue" class="w-100" />
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.encounterInvestigations not emitted: endpoint_not_available -->
            <!-- TODO(widget): p:autoComplete bound to diagnosis not emitted: entity_converter_not_proven:source_shape -->
            <button type="button" (click)="addDx()" [disabled]="submitting()">addDx</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="diagnosisComments" formControlName="diagnosisComments" class="w-100"></textarea>
            <!-- TODO(widget-attributes): attributes bound to diagnosisComments not reproduced: autoResize -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.encounterDiagnoses not emitted: endpoint_not_available -->
            <!-- TODO(widget): p:autoComplete bound to itemValue not emitted: entity_converter_not_proven:source_shape -->
            <button type="button" (click)="addEncounterProcedure()" [disabled]="submitting()">addEncounterProcedure</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="lobValue" formControlName="lobValue" class="w-100"></textarea>
            <!-- TODO(widget-attributes): attributes bound to lobValue not reproduced: autoResize -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.encounterProcedures not emitted: endpoint_not_available -->
          </div>
        </div>
      }
      <!-- TODO(f:ajax event=keyup process=&#64;this) bound to inpatientClinicalDataController.current.comments: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtWt update=txtBmi) bound to weight: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=keyup process=txtHt update=txtBmi) bound to height: ajax_without_listener_updates_view -->
      <!-- TODO(p:commandButton event=action process=acIx txtIx btnIx update=acIx txtIx gpIx) bound to inpatientClinicalDataController.addEncounterInvestigation: ajax_process_target_unresolved:acIx -->
      <!-- TODO(p:commandLink event=action process=clRemoveIx update=:#&#123;p:resolveFirstComponentWithId(&#39;gpIx&#39;,view).clientId&#125;) bound to inpatientClinicalDataController.removeEncounterInvestigation: ajax_process_target_unresolved:clRemoveIx -->
      <!-- TODO(p:commandButton event=action process=acDx txtDx btnAddDx update=acDx txtDx gpDx) bound to inpatientClinicalDataController.addDx: ajax_process_target_unresolved:acDx -->
      <!-- TODO(p:commandLink event=action process=clRemoveDx update=:#&#123;p:resolveFirstComponentWithId(&#39;tblDx&#39;,view).clientId&#125; ) bound to inpatientClinicalDataController.removeEncounterDiagnoses: ajax_process_target_unresolved:clRemoveDx -->
      <!-- TODO(p:commandButton event=action process=acSx txtSx btnSx update=acSx txtSx gpSx) bound to inpatientClinicalDataController.addEncounterProcedure: ajax_process_target_unresolved:acSx -->
      <!-- TODO(p:commandLink event=action process=btnRemoveSx update=tblSx ) bound to inpatientClinicalDataController.removeCfv: ajax_process_target_unresolved:btnRemoveSx -->
    </form>
  `,
})
export class ClinicalDataComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(duplicate_control): lobValue is bound by widgets of different kind or type (text(readonly=false):string:-:disabled=false / TextArea:string:-:disabled=false); the first defines the form control
  protected readonly form = this.fb.nonNullable.group({
    weight: [0],
    height: [0],
    sbp: [0],
    dbp: [0],
    lobValue: [''],
    diagnosisComments: [''],
  });


  protected inpatientClinicalDataController: { diagnosisComments: string | null } = { diagnosisComments: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly inpatientClinicalDataControllerApi: InpatientClinicalDataControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-clinical-data-xhtml');
    this.inpatientClinicalDataControllerApi.getDiagnosisComments().subscribe({
      next: (value) => { this.inpatientClinicalDataController.diagnosisComments = value; if (value != null) { this.form.patchValue({ diagnosisComments: value }); } },
      error: (error: unknown) => { console.error('inpatientClinicalDataController.diagnosisComments', error); },
    });
  }

  protected saveSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientClinicalDataController.saveSelected
    // business logic not yet extracted for saveSelected — see eir::uir's module docs
    console.warn("saveSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/clinical_data.xhtml)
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

  protected navigateToPatientProfileFromAdmissionProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/inward/clinical_data.xhtml)
    this.patientControllerApi.navigateToPatientProfileFromAdmissionProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToPatientProfileFromAdmissionProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected createWtChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientClinicalDataController.createWtChart
    // business logic not yet extracted for createWtChart — see eir::uir's module docs
    console.warn("createWtChart: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/chart" unresolved: target_view_not_captured (source: src/main/webapp/inward/clinical_data.xhtml)
    this.submitting.set(false);
  }

  protected createBpChart(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inpatientClinicalDataController.createBpChart
    // business logic not yet extracted for createBpChart — see eir::uir's module docs
    console.warn("createBpChart: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/chart" unresolved: target_view_not_captured (source: src/main/webapp/inward/clinical_data.xhtml)
    this.submitting.set(false);
  }

  protected addEncounterInvestigation(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:acIx: inpatientClinicalDataController.addEncounterInvestigation
    // business logic not yet extracted for addEncounterInvestigation — see eir::uir's module docs
    console.warn("addEncounterInvestigation: business logic not yet extracted — see eir::uir's module docs");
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

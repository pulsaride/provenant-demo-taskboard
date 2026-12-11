import { ChangeDetectionStrategy, Component } from '@angular/core';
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

@Component({
  selector: 'app-inward-assessment-inward-medicines',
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
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="navigateToCurrentAssessment()" [disabled]="submitting()">Back to Assessment </button>
            <button type="button" (click)="navigateToAssessmentListFromCapturePage()" [disabled]="submitting()">Assessment List </button>
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
            <button type="button" (click)="navigateToAssessmentDischargeMedicines()" [disabled]="submitting()">Discharge Medicines </button>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
        <label>Dose:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="dose" type="text" formControlName="dose" placeholder="Dose" />
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="doseUnit" formControlName="doseUnit">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="frequencyUnit" formControlName="frequencyUnit">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <label>Duration:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="duration" type="text" formControlName="duration" placeholder="Duration" />
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="durationUnit" formControlName="durationUnit">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <label class="w-100">&#160;</label>
        <button type="button" (click)="addEncounterMedicine()" [disabled]="submitting()">Add</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
      <!-- TODO(p:commandButton event=action process=btnAddRx acMedicine txtDose cmbDose cmbFrequency txtDuration cmbDuration update=panelEncounterMedicines) bound to inpatientClinicalDataController.addEncounterMedicine: ajax_process_target_unresolved:btnAddRx -->
    </form>
  `,
})
export class InwardAssessmentInwardMedicinesComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    dose: [0],
    doseUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    frequencyUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    duration: [0],
    durationUnit: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-assessment-inward-medicines-xhtml');
  }

  protected navigateToCurrentAssessment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inpatientClinicalDataController.navigateToCurrentAssessment
    // business logic not yet extracted for navigateToCurrentAssessment — see eir::uir's module docs
    console.warn("navigateToCurrentAssessment: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome "/inward/inward_clinical_assessment?faces-redirect=true" -> /inward-clinical-assessment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_assessment_inward_medicines.xhtml)
    // TODO(nav): outcome "/inward/inward_clinical_assessment_list?faces-redirect=true" -> /inward-clinical-assessment-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_assessment_inward_medicines.xhtml)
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
    // TODO(nav): every outcome of this action leads to /inward-clinical-assessment-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_assessment_inward_medicines.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_assessment_inward_medicines.xhtml)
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

  protected navigateToAssessmentDischargeMedicines(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inpatientClinicalDataController.navigateToAssessmentDischargeMedicines
    // business logic not yet extracted for navigateToAssessmentDischargeMedicines — see eir::uir's module docs
    console.warn("navigateToAssessmentDischargeMedicines: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_assessment_inward_medicines.xhtml)
    this.submitting.set(false);
  }

  protected addEncounterMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnAddRx: inpatientClinicalDataController.addEncounterMedicine
    // business logic not yet extracted for addEncounterMedicine — see eir::uir's module docs
    console.warn("addEncounterMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

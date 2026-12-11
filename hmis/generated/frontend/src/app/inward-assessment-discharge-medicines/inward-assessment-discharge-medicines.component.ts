import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { AdmissionControllerApi } from '../api/admission-controller.api';

@Component({
  selector: 'app-inward-assessment-discharge-medicines',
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
        <div class="ui-growl ui-widget" id="growlDischargeMedicines">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span>@if (message.detail) {<span [class]="'ui-growl' + '-detail'">{{ message.detail }}</span>}</div>
              </div>
            </div>
          }
        </div>
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="navigateToCurrentAssessment()" [disabled]="submitting()">Back to Assessment </button>
            <button type="button" (click)="navigateToAssessmentListFromCapturePage()" [disabled]="submitting()">Assessment List </button>
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
            <button type="button" (click)="navigateToAssessmentInwardMedicines()" [disabled]="submitting()">Inward Medicines </button>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="createDischargeIssueBillFromSelected()" [disabled]="submitting()">Create Discharge Issue Bill</button>
        <!-- TODO(widget): p:autoComplete bound to item not emitted: entity_converter_not_proven:force_selection_absent (maxResults) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="dose" type="text" formControlName="dose" class="flex-grow-1" placeholder="Dose" />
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
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="duration" type="text" formControlName="duration" class="flex-grow-1" placeholder="Duration" />
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="durationUnit" formControlName="durationUnit">
          <option [ngValue]="null">Select</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <button type="button" (click)="addDischargeMedicine()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.dischargeMedicines not emitted: table_attributes_unsupported (column:rendered, column:selectionBox, selection, selectionMode, selectionPageOnly, size, stripedRows) -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      }
      <!-- TODO(p:commandButton event=action process=&#64;this :formDischargeMedicines:tblDischargeRxx update=:formDischargeMedicines:growlDischargeMedicines) bound to inpatientClinicalDataController.createDischargeIssueBillFromSelected: ajax_process_target_unresolved::formDischargeMedicines:tblDischargeRxx -->
      <!-- TODO(p:commandButton event=action process=btnAddDischargeRx acDischargeMedicine txtDischargeDose cmbDischargeDose cmbDischargeFrequency txtDischargeDuration cmbDischargeDuration update=growlDischargeMedicines panelDischargeMedicines) bound to inpatientClinicalDataController.addDischargeMedicine: ajax_process_target_unresolved:btnAddDischargeRx -->
      <!-- TODO(p:commandButton event=action onclick=if (!confirm(&#39;Are you sure you want to delete this prescription?&#39;)) return false; process=&#64;this update=:formDischargeMedicines:growlDischargeMedicines :formDischargeMedicines:panelDischargeMedicines) bound to inpatientClinicalDataController.removeClinicalFindingValueForComposite: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardAssessmentDischargeMedicinesComponent {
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
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-assessment-discharge-medicines-xhtml');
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
    // TODO(nav): outcome "/inward/inward_clinical_assessment?faces-redirect=true" -> /inward-clinical-assessment; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_assessment_discharge_medicines.xhtml)
    // TODO(nav): outcome "/inward/inward_clinical_assessment_list?faces-redirect=true" -> /inward-clinical-assessment-list; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/inward/inward_assessment_discharge_medicines.xhtml)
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
    // TODO(nav): every outcome of this action leads to /inward-clinical-assessment-list; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/inward/inward_assessment_discharge_medicines.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_assessment_discharge_medicines.xhtml)
    this.admissionControllerApi.navigateToAdmissionProfilePage().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToAdmissionProfilePage', error);
        this.submitting.set(false);
      },
    });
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_assessment_discharge_medicines.xhtml)
    this.submitting.set(false);
  }

  protected createDischargeIssueBillFromSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved::formDischargeMedicines:tblDischargeRxx: inpatientClinicalDataController.createDischargeIssueBillFromSelected
    // business logic not yet extracted for createDischargeIssueBillFromSelected — see eir::uir's module docs
    console.warn("createDischargeIssueBillFromSelected: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_assessment_discharge_medicines.xhtml)
    this.submitting.set(false);
  }

  protected addDischargeMedicine(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:btnAddDischargeRx: inpatientClinicalDataController.addDischargeMedicine
    // business logic not yet extracted for addDischargeMedicine — see eir::uir's module docs
    console.warn("addDischargeMedicine: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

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
  selector: 'app-inward-clinical-discharge',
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
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="row">
          <div class="col-12 px-4">
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
            <!-- TODO(widget): f:setPropertyActionListener bound to parentAdmission not emitted: widget_not_proven -->
            <button type="button" (click)="navigateToAssessmentDischargeMedicines()" [disabled]="submitting()">Discharge Medications </button>
          </div>
        </div>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.clinicalDischargedBy.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inpatientClinicalDataController.parentAdmission.clinicalDischargeDateTime not emitted: endpoint_not_available -->
        <!-- TODO(widget): p:autoComplete bound to dischargeCondition not emitted: entity_converter_not_proven:source_shape (dropdown, inputStyle, minQueryLength) -->
        <!-- TODO(widget): p:datePicker bound to encounterDateTime not emitted: widget_type_unproven (inputStyle, monthNavigator, showButtonBar, showTime, yearNavigator) -->
        <!-- TODO(widget): p:autoComplete bound to diagnosis not emitted: entity_converter_not_proven:source_shape -->
        <button type="button" (click)="addDx()" [disabled]="submitting()">Add</button>
      <!-- TODO(widget): p:dataTable bound to inpatientClinicalDataController.encounterDiagnoses not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" placeholder="Enter discharge summary, course in hospital, investigations, treatments given, etc." rows="6"></textarea>
        <!-- TODO(widget-attributes): attributes bound to comments not reproduced: autoResize -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="followUpPlan" formControlName="followUpPlan" class="w-100" placeholder="e.g. Review at OPD in 2 weeks, referral to specialist, etc." rows="4"></textarea>
        <!-- TODO(widget-attributes): attributes bound to followUpPlan not reproduced: autoResize -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="activityInstructions" formControlName="activityInstructions" class="w-100" placeholder="e.g. Bed rest for 1 week, no heavy lifting, return to work after 2 weeks, etc." rows="4"></textarea>
        <!-- TODO(widget-attributes): attributes bound to activityInstructions not reproduced: autoResize -->
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="dietInstructions" formControlName="dietInstructions" class="w-100" placeholder="e.g. Low salt diet, diabetic diet, avoid oily food, etc." rows="4"></textarea>
        <!-- TODO(widget-attributes): attributes bound to dietInstructions not reproduced: autoResize -->
        <button type="button" (click)="saveClinicalDischarge()" [disabled]="submitting()">Save Draft</button>
        <button type="button" (click)="confirmClinicalDischarge()" [disabled]="submitting()">Confirm Clinical Discharge</button>
        <button type="button" (click)="cancelClinicalDischarge()" [disabled]="submitting()">Cancel Clinical Discharge</button>
      }
      <!-- TODO(p:commandButton event=action process=acDischargeDx btnAddDischargeDx update=acDischargeDx panelDischargeDiagnoses) bound to inpatientClinicalDataController.addDx: ajax_process_target_unresolved:acDischargeDx -->
      <!-- TODO(p:commandLink event=action process=clRemoveDischargeDx update=:#&#123;p:resolveFirstComponentWithId(&#39;tblDischargeDx&#39;,view).clientId&#125;) bound to inpatientClinicalDataController.removeEncounterDiagnoses: ajax_process_target_unresolved:clRemoveDischargeDx -->
    </form>
  `,
})
export class InwardClinicalDischargeComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    followUpPlan: [''],
    activityInstructions: [''],
    dietInstructions: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-clinical-discharge-xhtml');
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_discharge.xhtml)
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

  protected navigateToAssessmentDischargeMedicines(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: inpatientClinicalDataController.navigateToAssessmentDischargeMedicines
    // business logic not yet extracted for navigateToAssessmentDischargeMedicines — see eir::uir's module docs
    console.warn("navigateToAssessmentDischargeMedicines: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_clinical_discharge.xhtml)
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

  protected saveClinicalDischarge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:clinicalDischargeRecord.encounterDateTime:widget_type_unproven: inpatientClinicalDataController.saveClinicalDischarge
    // business logic not yet extracted for saveClinicalDischarge — see eir::uir's module docs
    console.warn("saveClinicalDischarge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected confirmClinicalDischarge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:clinicalDischargeRecord.encounterDateTime:widget_type_unproven: inpatientClinicalDataController.confirmClinicalDischarge
    // business logic not yet extracted for confirmClinicalDischarge — see eir::uir's module docs
    console.warn("confirmClinicalDischarge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelClinicalDischarge(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:clinicalDischargeRecord.encounterDateTime:widget_type_unproven: inpatientClinicalDataController.cancelClinicalDischarge
    // business logic not yet extracted for cancelClinicalDischarge — see eir::uir's module docs
    console.warn("cancelClinicalDischarge: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

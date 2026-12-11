import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-surgery-clinical-details',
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
        <span class="opdPanel">
          <div class="ui-panel">
            <div class="ui-panel-titlebar">
              <span class="ui-panel-title">
                <div class="d-flex justify-content-between align-items-center w-100">
                  <div class="d-flex align-items-center gap-2">
                    <label class="m-2">Surgery Clinical Details</label>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <span>{{ displayValues.name }}</span>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <span>{{ displayValues.bhtNo }}</span>
                  </div>
                  <div class="d-flex gap-2">
                    <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                    <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
                    <!-- TODO(ui_text): command_attribute_not_carried:immediate -->
                    <button type="button" class="ui-button-info ui-button-outlined" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
                    <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
                  </div>
                </div>
              </span>
            </div>
            <div class="ui-panel-content">
              <div class="row mb-3">
                <div class="col-12"><!-- TODO(ui_text): component_library_not_modelled --></div>
              </div>
              <div class="row">
                <div class="col-md-6">
                  <div class="ui-panel">
                    <div class="ui-panel-titlebar"><span class="ui-panel-title"> Surgery Timing &amp; Notes </span></div>
                    <div class="ui-panel-content">
                      <table style="width:100%">
                        <tbody>
                          <tr>
                            <td class="col-4"><label>Surgery Name</label></td>
                            <td class="col-8">
                              <span>{{ displayValues.name }}</span>
                            </td>
                          </tr>
                          <tr>
                            <td class="col-4"><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>Start Time</label></td>
                            <td class="col-8">
                              <!-- TODO(widget): p:calendar bound to fromTime not emitted: widget_type_unproven (showTime) -->
                            </td>
                          </tr>
                          <tr>
                            <td class="col-4"><!-- TODO(ui_text): label_for_not_carried:label_target_not_a_field --><label>End Time</label></td>
                            <td class="col-8">
                              <!-- TODO(widget): p:calendar bound to toTime not emitted: widget_type_unproven (showTime) -->
                            </td>
                          </tr>
                          <tr>
                            <td class="col-4"></td>
                            <td class="col-8">
                              <label for="comments">Operative Notes</label>
                              <textarea id="comments" formControlName="comments" class="my-1" rows="6"></textarea>
                              <!-- TODO(widget-attributes): attributes bound to comments not reproduced: autoResize -->
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <button type="button" (click)="saveSurgicalDetails()" [disabled]="submitting()">Save Details</button>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="ui-panel">
                    <!-- TODO(ui_text): layout_id_not_carried -->
                    <div class="ui-panel-titlebar"><span class="ui-panel-title"> Surgical Team </span></div>
                    <div class="ui-panel-content">
                      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                      <!-- TODO(ui_text): label_not_extracted -->
                      <select id="patientEncounterComponentType" formControlName="patientEncounterComponentType">
                        <!-- TODO(options): not emitted: item_attributes_unsupported -->
                        @for (item of patientEncounterComponentTypesOptions(); track $index) {
                          <option [ngValue]="item.value">{{ item.label }}</option>
                        }
                      </select>
                      <!-- TODO(widget-attributes): attributes bound to patientEncounterComponentType not reproduced: class -->
                      <!-- TODO(widget): p:autoComplete bound to clinicalSpeciality not emitted: entity_converter_not_proven:source_shape -->
                      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                      <!-- TODO(ui_text): label_not_extracted -->
                      <input id="description" type="text" formControlName="description" class="my-1" />
                      <!-- TODO(widget-attributes): attributes bound to description not reproduced: size -->
                      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                      <button type="button" (click)="addClinicalStaff()" [disabled]="submitting()">Add to Team</button>
      <!-- TODO(widget): p:dataTable bound to surgeryBillController.clinicalEncounterComponents not emitted: table_attributes_unsupported (column:rendered) -->
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </span>
      }
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
      <!-- TODO(f:ajax event=itemSelect process=cmbClinRole cmbClinSpe update=cmbClinDoc) bound to surgeryBillController.clinicalSpeciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect process=cmbClinRole cmbClinSpe cmbClinDoc update=cmbClinDoc) bound to surgeryBillController.clinicalEncounterComponent.staff: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SurgeryClinicalDetailsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientEncounterComponentTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; bhtNo: string } = { name: '', bhtNo: '' };
  protected readonly form = this.fb.nonNullable.group({
    comments: [''],
    patientEncounterComponentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    description: [''],
  });


  protected enumController: { patientEncounterComponentTypes: Record<string, string>[] } = { patientEncounterComponentTypes: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-surgery-clinical-details-xhtml');
    this.enumControllerApi.getPatientEncounterComponentTypes().subscribe({
      next: (value) => { this.enumController.patientEncounterComponentTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientEncounterComponentTypes', error); },
    });
    this.enumControllerApi.getPatientEncounterComponentTypes().subscribe({
      next: (value) => { this.patientEncounterComponentTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientEncounterComponentTypes items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('patientEncounterComponentType', this.patientEncounterComponentTypesOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToSearchPatients(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientControllerApi.navigateToSearchPatients().subscribe({
      next: () => {
        void this.router.navigateByUrl('/opd-patient-search');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToSearchPatients', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_clinical_details.xhtml)
    this.patientControllerApi.navigateToOpdPatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToOpdPatientProfile', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_clinical_details.xhtml)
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

  protected saveSurgicalDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:surgeryBill.procedure.fromTime:widget_type_unproven: surgeryBillController.saveSurgicalDetails
    // business logic not yet extracted for saveSurgicalDetails — see eir::uir's module docs
    console.warn("saveSurgicalDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addClinicalStaff(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:surgeryBill.procedure.fromTime:widget_type_unproven: surgeryBillController.addClinicalStaff
    // business logic not yet extracted for addClinicalStaff — see eir::uir's module docs
    console.warn("addClinicalStaff: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

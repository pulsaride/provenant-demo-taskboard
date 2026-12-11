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
import { InwardProfessionalBillControllerApi } from '../api/inward-professional-bill-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { SurgeryBillControllerApi } from '../api/surgery-bill-controller.api';

@Component({
  selector: 'app-surgery-professional-fees',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="navigateToAddSurgeriesFromMenu()" [disabled]="submitting()">Surgery WorkBench</button>
      <label>Type Surgery Name or BHT : </label>
      <!-- TODO(widget): p:autoComplete bound to batchBill not emitted: entity_converter_not_proven:source_shape -->
      <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
      <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="clearProfessionalFeeForm()" [disabled]="submitting()">Clear Form</button>
      <button type="button" (click)="saveProfessionalFeeBill()" [disabled]="submitting()">Settle Bill</button>
      <label>Role</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="patientEncounterComponentType" formControlName="patientEncounterComponentType">
        <option [ngValue]="null">Please select Role</option>
        @for (item of patientEncounterComponentTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to patientEncounterComponentType not reproduced: class -->
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="professionalFeeCategory" formControlName="professionalFeeCategory">
        @for (item of professionalFeeCategoryOptionsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to professionalFeeCategory not reproduced: class -->
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="description" type="text" formControlName="description" class="mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to description not reproduced: autocomplete, size -->
      <label>Fee</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="feeValue" type="text" formControlName="feeValue" class="mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to feeValue not reproduced: autocomplete, size -->
      <button type="button" (click)="addProfessionalFee()" [disabled]="submitting()">Add Professional Fee</button>
      <!-- TODO(widget): p:dataTable bound to inwardProfessionalBillController.proEncounterComponents not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardProfessionalBillController.surgeryProfessionalFeeBills not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to inwardProfessionalBillController.navigateToSurgeryProfessionalFeesList not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
      <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <button type="button" (click)="clearProfessionalFeeForm()" [disabled]="submitting()">Add More Fees</button>
      <dialog id="dlg_profFeeSettleConfigDialog">
        <header>Print Settings</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <table cellpadding="5">
          <tbody>
            <tr>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="profFeeA4" type="checkbox" formControlName="profFeeA4" />
              </td>
              <td><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>A4 Paper</label></td>
            </tr>
            <tr>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="profFee5x5" type="checkbox" formControlName="profFee5x5" />
              </td>
              <td><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>5x5 Inch Paper</label></td>
            </tr>
            <tr>
              <td>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="profFeePos" type="checkbox" formControlName="profFeePos" />
              </td>
              <td><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label>POS Paper</label></td>
            </tr>
          </tbody>
        </table>
        <button type="button" (click)="saveProfFeeConfig()" [disabled]="submitting()">Save</button>
        <button type="button" (click)="hide_profFeeSettleConfigDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:style -->
      <button type="button" routerLink="/patient-surgery">patient-surgery</button>
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;inwardProfessionalBillController.onSurgeryProfessionalFeeSpecialitySelect&#125; process=&#64;this update=cmbDoc cmbFeeCategory) bound to inwardProfessionalBillController.proEncounterComponent.billFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;inwardProfessionalBillController.onSurgeryProfessionalFeeStaffSelect&#125; update=profPanel) bound to inwardProfessionalBillController.proEncounterComponent.billFee.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;profFeeSettleConfigDialog&#39;).show()) bound to offset:21645: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=open listener=#&#123;inwardProfessionalBillController.loadProfFeeConfig&#125; update=profFeeSettleConfigForm) bound to offset:25446: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SurgeryProfessionalFeesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly patientEncounterComponentTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly professionalFeeCategoryOptionsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    patientEncounterComponentType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    professionalFeeCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    description: [''],
    feeValue: [0],
    profFeeA4: [false],
    profFee5x5: [false],
    profFeePos: [false],
  });


  protected enumController: { patientEncounterComponentTypes: Record<string, string>[] } = { patientEncounterComponentTypes: [] };

  protected inwardProfessionalBillController: { professionalFeeCategoryOptions: Record<string, string>[]; profFeeA4: boolean | null; profFee5x5: boolean | null; profFeePos: boolean | null } = { professionalFeeCategoryOptions: [], profFeeA4: null, profFee5x5: null, profFeePos: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardProfessionalBillControllerApi: InwardProfessionalBillControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly surgeryBillControllerApi: SurgeryBillControllerApi,
  ) {}
  // TODO(nav): outcome "/theater/surgery_professional_fees_list?faces-redirect=true" -> /surgery-professional-fees-list; action method navigateToSurgeryProfessionalFeesList(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/theater/surgery_professional_fees.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-surgery-professional-fees-xhtml');
    this.enumControllerApi.getPatientEncounterComponentTypes().subscribe({
      next: (value) => { this.enumController.patientEncounterComponentTypes = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientEncounterComponentTypes', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfessionalFeeCategoryOptions().subscribe({
      next: (value) => { this.inwardProfessionalBillController.professionalFeeCategoryOptions = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.professionalFeeCategoryOptions', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfFeeA4().subscribe({
      next: (value) => { this.inwardProfessionalBillController.profFeeA4 = value; /* TODO(read): scalar_control_not_proven: inwardProfessionalBillController.profFeeA4 */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.profFeeA4', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfFee5x5().subscribe({
      next: (value) => { this.inwardProfessionalBillController.profFee5x5 = value; /* TODO(read): scalar_control_not_proven: inwardProfessionalBillController.profFee5x5 */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.profFee5x5', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfFeePos().subscribe({
      next: (value) => { this.inwardProfessionalBillController.profFeePos = value; /* TODO(read): scalar_control_not_proven: inwardProfessionalBillController.profFeePos */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.profFeePos', error); },
    });
    this.enumControllerApi.getPatientEncounterComponentTypes().subscribe({
      next: (value) => { this.patientEncounterComponentTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.patientEncounterComponentTypes items', error); },
    });
    this.inwardProfessionalBillControllerApi.getProfessionalFeeCategoryOptions().subscribe({
      next: (value) => { this.professionalFeeCategoryOptionsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.professionalFeeCategoryOptions items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('professionalFeeCategory', this.professionalFeeCategoryOptionsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToAddSurgeriesFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.surgeryBillControllerApi.navigateToAddSurgeriesFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/surgery-add');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddSurgeriesFromMenu', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_professional_fees.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/surgery_professional_fees.xhtml)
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

  protected clearProfessionalFeeForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardProfessionalBillController.clearProfessionalFeeForm
    // business logic not yet extracted for clearProfessionalFeeForm — see eir::uir's module docs
    console.warn("clearProfessionalFeeForm: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveProfessionalFeeBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardProfessionalBillController.saveProfessionalFeeBill
    // business logic not yet extracted for saveProfessionalFeeBill — see eir::uir's module docs
    console.warn("saveProfessionalFeeBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addProfessionalFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardProfessionalBillController.addProfessionalFee
    // business logic not yet extracted for addProfessionalFee — see eir::uir's module docs
    console.warn("addProfessionalFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected saveProfFeeConfig(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: inwardProfessionalBillController.saveProfFeeConfig
    // business logic not yet extracted for saveProfFeeConfig — see eir::uir's module docs
    console.warn("saveProfFeeConfig: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_profFeeSettleConfigDialog(): void {
    (document.getElementById('dlg_profFeeSettleConfigDialog') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_profFeeSettleConfigDialog(): void {
    (document.getElementById('dlg_profFeeSettleConfigDialog') as HTMLDialogElement | null)?.close();
  }
}

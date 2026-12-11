import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { BhtSummeryControllerApi } from '../api/bht-summery-controller.api';
import { InwardProfessionalBillControllerApi } from '../api/inward-professional-bill-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';

@Component({
  selector: 'app-inward-bill-professional',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of loggableInstitutionsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
        <!-- TODO(widget): p:autoComplete bound to patientEncounter not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.patientEncounter.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.patientEncounter.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
        <button type="button" (click)="selectPatientEncounter()" [disabled]="submitting()">Continue</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">To Add Another Professional Fee</button>
        <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">navigateToInpatientProfile</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">navigateToSearchPatients</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">navigateToOpdPatientProfile</button>
        <!-- TODO(ui_text): command_text_not_extracted -->
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
        <label class="fw-bold">Speciality</label>
        <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
        <label class="fw-bold">Doctor</label>
        <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape (maxResults) -->
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="professionalFeeCategory" formControlName="professionalFeeCategory">
          @for (item of professionalFeeCategoryOptionsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <label class="fw-bold">Fee Amount</label>
        <!-- TODO(widget): p:inputNumber bound to feeValue not emitted: widget_not_proven -->
        <!-- TODO(widget): p:toggleSwitch bound to freeOfChargeProfessionalPayment not emitted: widget_not_proven -->
        <!-- TODO(widget): p:toggleSwitch bound to feeCollectedByDoctorProfessionalPayment not emitted: widget_not_proven -->
        <label class="fw-bold">Fee at</label>
        <!-- TODO(widget): p:datePicker bound to feeAt not emitted: widget_type_unproven (showTime, timeInput) -->
        <label class="fw-bold">Comments</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comments" formControlName="comments" class="w-100" placeholder="Optional comments..." rows="2"></textarea>
        <button type="button" (click)="addToProBill()" [disabled]="submitting()">Add Professional Fee</button>
      <!-- TODO(widget): p:dataTable bound to inwardProfessionalBillController.encounterProfessionalFees not emitted: endpoint_not_available -->
        <label class="fs-6 fw-bold text-muted mb-0">Total Professional Fees</label>
        <span>{{ displayValues.totalProfessionalFeesForEncounter }}</span>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="addAnotherProfessionalFee()" [disabled]="submitting()">Add Another Professional Fee</button>
        <button type="button" (click)="makeNull()" [disabled]="submitting()">Change Patient / New Encounter</button>
        <button type="button" (click)="navigateToInpatientProfile()" [disabled]="submitting()">Inpatient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
        <!-- TODO(widget): f:setPropertyActionListener bound to patientEncounter not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.deptId not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.patientEncounter.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.patientEncounter.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.billDate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to inwardProfessionalBillController.current.comments not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardProfessionalBillController.lstBillFees not emitted: endpoint_not_available -->
      }
      <!-- TODO(p:ajax event=itemSelect update=pnlPatientPreview) bound to inwardProfessionalBillController.current.patientEncounter: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;inwardProfessionalBillController.onSpecialitySelect&#125; process=acSpeciality update=scStaff pIxAdd pBillDetails) bound to inwardProfessionalBillController.currentBillFee.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=itemSelect listener=#&#123;inwardProfessionalBillController.onDoctorSelect&#125; process=scStaff update=pIxAdd pBillDetails) bound to inwardProfessionalBillController.currentBillFee.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=profPanel pBillDetails) bound to inwardProfessionalBillController.freeOfChargeProfessionalPayment: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=collectedByDoctorLabel) bound to inwardProfessionalBillController.feeCollectedByDoctorProfessionalPayment: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this acAssignPackageStaff update=&#64;form) bound to offset:38233: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardBillProfessionalComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly professionalFeeCategoryOptionsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalProfessionalFeesForEncounter: number } = { totalProfessionalFeesForEncounter: 0 };
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    professionalFeeCategory: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    comments: [''],
  });


  protected inwardProfessionalBillController: { professionalFeeCategoryOptions: Record<string, string>[]; freeOfChargeProfessionalPayment: boolean | null; feeCollectedByDoctorProfessionalPayment: boolean | null; totalProfessionalFeesForEncounter: number | null } = { professionalFeeCategoryOptions: [], freeOfChargeProfessionalPayment: null, feeCollectedByDoctorProfessionalPayment: null, totalProfessionalFeesForEncounter: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bhtSummeryControllerApi: BhtSummeryControllerApi,
    private readonly inwardProfessionalBillControllerApi: InwardProfessionalBillControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-bill-professional-xhtml');
    this.inwardProfessionalBillControllerApi.getProfessionalFeeCategoryOptions().subscribe({
      next: (value) => { this.inwardProfessionalBillController.professionalFeeCategoryOptions = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.professionalFeeCategoryOptions', error); },
    });
    this.inwardProfessionalBillControllerApi.getFreeOfChargeProfessionalPayment().subscribe({
      next: (value) => { this.inwardProfessionalBillController.freeOfChargeProfessionalPayment = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.freeOfChargeProfessionalPayment', error); },
    });
    this.inwardProfessionalBillControllerApi.getFeeCollectedByDoctorProfessionalPayment().subscribe({
      next: (value) => { this.inwardProfessionalBillController.feeCollectedByDoctorProfessionalPayment = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.feeCollectedByDoctorProfessionalPayment', error); },
    });
    this.inwardProfessionalBillControllerApi.getTotalProfessionalFeesForEncounter().subscribe({
      next: (value) => { this.inwardProfessionalBillController.totalProfessionalFeesForEncounter = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardProfessionalBillController.totalProfessionalFeesForEncounter', error); },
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

  protected navigateToBackNursingWorkBench(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.nursingWorkBenchControllerApi.navigateToBackNursingWorkBench().subscribe({
      next: () => {
        void this.router.navigateByUrl('/webapp-nurse-index');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBackNursingWorkBench', error);
        this.submitting.set(false);
      },
    });
  }

  protected selectPatientEncounter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentBillFee.feeAt:widget_type_unproven: inwardProfessionalBillController.selectPatientEncounter
    // business logic not yet extracted for selectPatientEncounter — see eir::uir's module docs
    console.warn("selectPatientEncounter: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentBillFee.feeAt:widget_type_unproven: inwardProfessionalBillController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToInpatientProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_professional.xhtml)
    this.bhtSummeryControllerApi.navigateToInpatientProfile().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInpatientProfile', error);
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_bill_professional.xhtml)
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

  protected addToProBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentBillFee.feeAt:widget_type_unproven: inwardProfessionalBillController.addToProBill
    // business logic not yet extracted for addToProBill — see eir::uir's module docs
    console.warn("addToProBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addAnotherProfessionalFee(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:currentBillFee.feeAt:widget_type_unproven: inwardProfessionalBillController.addAnotherProfessionalFee
    // business logic not yet extracted for addAnotherProfessionalFee — see eir::uir's module docs
    console.warn("addAnotherProfessionalFee: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for inwardProfessionalBillController.onInstitutionChange
  }
}

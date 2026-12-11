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
import { AdmissionControllerApi } from '../api/admission-controller.api';
import { NursingWorkBenchControllerApi } from '../api/nursing-work-bench-controller.api';
import { PatientControllerApi } from '../api/patient-controller.api';
import { RoomChangeControllerApi } from '../api/room-change-controller.api';
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';

@Component({
  selector: 'app-inward-room-change',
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
        <div class="alert alert-warning d-flex align-items-center gap-2 my-3" role="alert"><i class="fa-solid fa-triangle-exclamation"></i> This page is deprecated. Please use Patient Room Details (from the Interim Bill or Admission Profile page) for room management going forward. This page is kept only as a fallback and will be removed later. </div>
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
        <!-- TODO(widget): admcc:admission_search bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to roomChangeController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToSearchPatients()" [disabled]="submitting()">Patient Lookup</button>
        <button type="button" (click)="navigateToOpdPatientProfile()" [disabled]="submitting()">Patient Profile</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <!-- TODO(widget): f:setPropertyActionListener bound to patient not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToBackNursingWorkBench()" [disabled]="submitting()">Nursing WorkBench</button>
      <!-- TODO(widget): output bound to roomChangeController.current.guardian.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.guardian.address not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.guardian.mobile not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to roomChangeController.current.currentPatientRoom.admittedAt not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="newRoomFacilityCharge" type="text" autocomplete="off" [value]="label_newRoomFacilityCharge()" (input)="suggest_newRoomFacilityCharge($any($event.target).value)" (blur)="blur_newRoomFacilityCharge()" />
      <ul role="listbox" [hidden]="suggestions_newRoomFacilityCharge().length === 0">@for (suggestion of suggestions_newRoomFacilityCharge(); track suggestion['value']) {<li role="option" (mousedown)="pick_newRoomFacilityCharge(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to newRoomFacilityCharge not reproduced: class -->
        <button type="button" (click)="change()" [disabled]="submitting()">Change</button>
        <button type="button" (click)="addNewRoom()" [disabled]="submitting()">Add New Room</button>
        <!-- TODO(widget): p:datePicker bound to changeAt not emitted: widget_type_unproven (showButtonBar, showTime, timeInput) -->
        <!-- TODO(widget): p:autoComplete bound to newConsultant not emitted: entity_converter_not_proven:source_shape (maxResults) -->
        <!-- TODO(widget): p:autoComplete bound to newPrimeConsultant not emitted: entity_converter_not_proven:source_shape (maxResults) -->
      <!-- TODO(widget): p:dataTable bound to roomChangeController.patientRoom not emitted: table_attributes_unsupported (column:class) -->
      <!-- TODO(widget): p:dataTable bound to roomChangeController.patientRoom not emitted: table_attributes_unsupported (column:class) -->
      }
      <!-- TODO(p:ajax event= listener=#&#123;roomChangeController.onInstitutionChange&#125; update=admissionSearch pnlPatientPreview btnSelect) bound to institution: ajax_update_target_static:btnSelect -->
    </form>
  `,
})
export class InwardRoomChangeComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    newRoomFacilityCharge: [''],
  });


  protected roomChangeController: { changeAt: string | null } = { changeAt: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly nursingWorkBenchControllerApi: NursingWorkBenchControllerApi,
    private readonly patientControllerApi: PatientControllerApi,
    private readonly roomChangeControllerApi: RoomChangeControllerApi,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-room-change-xhtml');
    this.roomChangeControllerApi.getChangeAt().subscribe({
      next: (value) => { this.roomChangeController.changeAt = value; /* TODO(read): scalar_control_not_proven: roomChangeController.changeAt */ },
      error: (error: unknown) => { console.error('roomChangeController.changeAt', error); },
    });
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_room_change.xhtml)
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
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_room_change.xhtml)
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

  protected change(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: roomChangeController.change
    // business logic not yet extracted for change — see eir::uir's module docs
    console.warn("change: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected addNewRoom(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:changeAt:widget_type_unproven: roomChangeController.addNewRoom
    // business logic not yet extracted for addNewRoom — see eir::uir's module docs
    console.warn("addNewRoom: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for roomChangeController.onInstitutionChange
  }

  protected readonly suggestions_newRoomFacilityCharge = signal<readonly Record<string, string>[]>([]);
  protected readonly label_newRoomFacilityCharge = signal<string>('');

  protected suggest_newRoomFacilityCharge(text: string): void {
    this.label_newRoomFacilityCharge.set(text);
    this.form.get('newRoomFacilityCharge')?.setValue('');
    if (text.length < 1) {
      this.suggestions_newRoomFacilityCharge.set([]);
      return;
    }
    this.roomFacilityChargeControllerApi.getCompleteRoom({ query: text }).subscribe({
      next: (list) => this.suggestions_newRoomFacilityCharge.set(list ?? []),
      error: (error: unknown) => console.error('completeRoom', error),
    });
  }

  protected pick_newRoomFacilityCharge(suggestion: Record<string, string>): void {
    this.label_newRoomFacilityCharge.set(suggestion['label']);
    this.form.get('newRoomFacilityCharge')?.setValue(suggestion['value']);
    this.suggestions_newRoomFacilityCharge.set([]);
  }

  protected blur_newRoomFacilityCharge(): void {
    this.suggestions_newRoomFacilityCharge.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('newRoomFacilityCharge')?.value === '') {
      this.label_newRoomFacilityCharge.set('');
    }
  }
}

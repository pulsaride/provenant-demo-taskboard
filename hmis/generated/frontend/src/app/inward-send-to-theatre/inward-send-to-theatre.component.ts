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
import { PatientTransferControllerApi } from '../api/patient-transfer-controller.api';

@Component({
  selector: 'app-inward-send-to-theatre',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Back to Dashboard</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to patientTransferController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.current.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.current.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.current.currentPatientRoom.roomFacilityCharge.department.name not emitted: endpoint_not_available -->
        <div class="row g-3">
          <div class="col-md-6">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="fw-bold mb-1">Theatre Room</label>
            <div>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="targetRoomFacilityCharge" formControlName="targetRoomFacilityCharge">
                <!-- TODO(options): not emitted: item_attributes_unsupported -->
                @for (item of theatreRoomsForCurrentInstitutionOptions(); track $index) {
                  <option [ngValue]="item.value">{{ item.label }}</option>
                }
              </select>
            </div>
          </div>
          <div class="col-md-6">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="fw-bold mb-1">Surgery (optional)</label>
            <div>
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="selectedSurgeryBill" formControlName="selectedSurgeryBill">
                <!-- TODO(options): not emitted: item_attributes_unsupported -->
                <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
              </select>
            </div>
          </div>
          <div class="col-12">
            <!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown -->
            <label class="fw-bold mb-1">Notes (optional)</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <textarea id="notes" formControlName="notes" placeholder="Pre-operative notes, checklist items..." rows="3"></textarea>
          </div>
          <div class="col-12 d-flex gap-2">
            <button type="button" (click)="sendToTheatre()" [disabled]="submitting()">Send to Theatre</button>
            <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Cancel</button>
          </div>
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.toRoomFacilityCharge.name not emitted: endpoint_not_available -->
        </div>
      }
    </form>
  `,
})
export class InwardSendToTheatreComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly theatreRoomsForCurrentInstitutionOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    targetRoomFacilityCharge: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    selectedSurgeryBill: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    notes: [''],
  });


  protected patientTransferController: { theatreRoomsForCurrentInstitution: Record<string, string>[]; notes: string | null } = { theatreRoomsForCurrentInstitution: [], notes: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly patientTransferControllerApi: PatientTransferControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-send-to-theatre-xhtml');
    this.patientTransferControllerApi.getTheatreRoomsForCurrentInstitution().subscribe({
      next: (value) => { this.patientTransferController.theatreRoomsForCurrentInstitution = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientTransferController.theatreRoomsForCurrentInstitution', error); },
    });
    this.patientTransferControllerApi.getNotes().subscribe({
      next: (value) => { this.patientTransferController.notes = value; if (value != null) { this.form.patchValue({ notes: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientTransferController.notes', error); },
    });
    this.patientTransferControllerApi.getTheatreRoomsForCurrentInstitution().subscribe({
      next: (value) => { this.theatreRoomsForCurrentInstitutionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('patientTransferController.theatreRoomsForCurrentInstitution items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('targetRoomFacilityCharge', this.theatreRoomsForCurrentInstitutionOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_send_to_theatre.xhtml)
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

  protected sendToTheatre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: patientTransferController.sendToTheatre
    // business logic not yet extracted for sendToTheatre — see eir::uir's module docs
    console.warn("sendToTheatre: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

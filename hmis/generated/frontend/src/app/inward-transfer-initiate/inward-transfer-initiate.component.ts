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
import { PatientTransferControllerApi } from '../api/patient-transfer-controller.api';
import { RoomFacilityChargeControllerApi } from '../api/room-facility-charge-controller.api';

@Component({
  selector: 'app-inward-transfer-initiate',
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
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="institution" formControlName="institution" (change)="ajax_institution_valueChange()">
          <!-- TODO(options): not emitted: item_attributes_unsupported -->
          @for (item of loggableInstitutionsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to institution not reproduced: label -->
        <!-- TODO(widget): admcc:admission_search bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to patientTransferController.current.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.current.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.current.patient.phn not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.current.currentPatientRoom.roomFacilityCharge.name not emitted: endpoint_not_available -->
        <button type="button" (click)="onPatientSelected()" [disabled]="submitting()">Continue</button>
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
        <button type="button" (click)="navigateToInitiateTransfer()" [disabled]="submitting()">Change Patient</button>
        <label>Current Room</label>
        <label>:</label>
        <label>Current Department</label>
        <label>:</label>
      <!-- TODO(widget): p:dataTable bound to patientTransferController.pendingRequestForCurrentAsList not emitted: endpoint_not_available -->
        <label>Target Room</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="targetRoomFacilityCharge" type="text" autocomplete="off" [value]="label_targetRoomFacilityCharge()" (input)="suggest_targetRoomFacilityCharge($any($event.target).value)" (blur)="blur_targetRoomFacilityCharge()" />
      <ul role="listbox" [hidden]="suggestions_targetRoomFacilityCharge().length === 0">@for (suggestion of suggestions_targetRoomFacilityCharge(); track suggestion['value']) {<li role="option" (mousedown)="pick_targetRoomFacilityCharge(suggestion)">{{ suggestion['label'] }}</li>}</ul>
        <!-- TODO(widget-attributes): attributes bound to targetRoomFacilityCharge not reproduced: autocomplete_columns_not_carried, class -->
        <label>Notes</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="notes" formControlName="notes" class="my-2 mx-5" cols="40" rows="3"></textarea>
        <button type="button" (click)="initiateTransfer()" [disabled]="submitting()">Initiate Transfer</button>
      <!-- TODO(widget): p:dataTable bound to patientTransferController.currentAdmissionRequests not emitted: endpoint_not_available -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to patientTransferController.cancelPendingAndReopen not emitted: endpoint_not_available -->
        <button type="button" (click)="startNewTransfer()" [disabled]="submitting()">New Transfer</button>
        <button type="button" (click)="navigateToInitiateTransfer()" [disabled]="submitting()">Change Patient</button>
        <button type="button" (click)="navigateToAdmissionProfilePage()" [disabled]="submitting()">Inpatient Dashboard</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to current not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.admission.bhtNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.admission.patient.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.admission.patient.person.ageAsString not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.admission.patient.person.sex not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.toRoomFacilityCharge.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.toRoomFacilityCharge.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.initiatedAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.initiatedBy.webUserPerson.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to patientTransferController.lastInitiatedRequest.notes not emitted: endpoint_not_available -->
      }
    </form>
  `,
})
export class InwardTransferInitiateComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly loggableInstitutionsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    targetRoomFacilityCharge: [''],
    notes: [''],
  });


  protected patientTransferController: { notes: string | null } = { notes: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly admissionControllerApi: AdmissionControllerApi,
    private readonly patientTransferControllerApi: PatientTransferControllerApi,
    private readonly roomFacilityChargeControllerApi: RoomFacilityChargeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-transfer-initiate-xhtml');
    this.patientTransferControllerApi.getNotes().subscribe({
      next: (value) => { this.patientTransferController.notes = value; if (value != null) { this.form.patchValue({ notes: value }); } },
      error: (error: unknown) => { console.error('patientTransferController.notes', error); },
    });
  }

  protected onPatientSelected(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: patientTransferController.onPatientSelected
    // business logic not yet extracted for onPatientSelected — see eir::uir's module docs
    console.warn("onPatientSelected: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToAdmissionProfilePage(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/inward/inward_transfer_initiate.xhtml)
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

  protected navigateToInitiateTransfer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.patientTransferControllerApi.navigateToInitiateTransfer().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-transfer-initiate');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInitiateTransfer', error);
        this.submitting.set(false);
      },
    });
  }

  protected initiateTransfer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: patientTransferController.initiateTransfer
    // business logic not yet extracted for initiateTransfer — see eir::uir's module docs
    console.warn("initiateTransfer: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected startNewTransfer(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: patientTransferController.startNewTransfer
    // business logic not yet extracted for startNewTransfer — see eir::uir's module docs
    console.warn("startNewTransfer: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institution_valueChange(): void {
    if (this.form.controls['institution'].invalid) {
      this.form.controls['institution'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for patientTransferController.onInstitutionChange
  }

  protected readonly suggestions_targetRoomFacilityCharge = signal<readonly Record<string, string>[]>([]);
  protected readonly label_targetRoomFacilityCharge = signal<string>('');

  protected suggest_targetRoomFacilityCharge(text: string): void {
    this.label_targetRoomFacilityCharge.set(text);
    this.form.get('targetRoomFacilityCharge')?.setValue('');
    if (text.length < 1) {
      this.suggestions_targetRoomFacilityCharge.set([]);
      return;
    }
    this.roomFacilityChargeControllerApi.getCompleteRoom({ query: text }).subscribe({
      next: (list) => this.suggestions_targetRoomFacilityCharge.set(list ?? []),
      error: (error: unknown) => console.error('completeRoom', error),
    });
  }

  protected pick_targetRoomFacilityCharge(suggestion: Record<string, string>): void {
    this.label_targetRoomFacilityCharge.set(suggestion['label']);
    this.form.get('targetRoomFacilityCharge')?.setValue(suggestion['value']);
    this.suggestions_targetRoomFacilityCharge.set([]);
  }

  protected blur_targetRoomFacilityCharge(): void {
    this.suggestions_targetRoomFacilityCharge.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('targetRoomFacilityCharge')?.value === '') {
      this.label_targetRoomFacilityCharge.set('');
    }
  }
}

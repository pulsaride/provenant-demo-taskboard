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
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { AppointmentStatus, InwardReservationControllerCurrentReservationDTOView, InwardReservationControllerFindReservationsRequest } from '../api/models';

@Component({
  selector: 'app-inward-reservations-schedule-calendar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="findReservations()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="calanderStatus" formControlName="calanderStatus">
        <option [ngValue]="null">Any Status</option>
        @for (item of appointmentStatusOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to calanderStatus not reproduced: autoWidth, filter -->
      <button type="submit" [disabled]="submitting()">Find Reservations </button>
      <!-- TODO(widget): p:schedule bound to reservationModel not emitted: widget_not_proven -->
      <dialog id="dlg_eventDialog">
        <header>Reservations Details</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ displayValues.appointmentNumber }}</span>
        <span>{{ displayValues.reservedFrom }}</span>
        <span>{{ displayValues.reservedTo }}</span>
        <span>{{ displayValues.refDoctorNameWithTitle }}</span>
        <span>{{ displayValues.roomNo }}</span>
        <span>{{ displayValues.patientNameWithTitle }}</span>
        <span>{{ displayValues.ageAndGender }}</span>
        <span>{{ displayValues.patientMobile }}</span>
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <div class="d-flex justify-content-end mt-3">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to appointmentController.navigatePatientAdmit not emitted: endpoint_not_available -->
        </div>
        <button type="button" (click)="hide_eventDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event=eventSelect listener=#&#123;inwardReservationController.onEventSelectCal&#125; oncomplete=PF(&#39;eventDialog&#39;).show(); update=eventDetails) bound to inwardReservationController.reservationModel: ajax_owner_not_emitted -->
    </form>
  `,
})
export class InwardReservationsScheduleCalendarComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly appointmentStatusOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { appointmentNumber: string; reservedFrom: string; reservedTo: string; refDoctorNameWithTitle: string; roomNo: string; patientNameWithTitle: string; ageAndGender: string; patientMobile: string } = { appointmentNumber: '', reservedFrom: '', reservedTo: '', refDoctorNameWithTitle: '', roomNo: '', patientNameWithTitle: '', ageAndGender: '', patientMobile: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    calanderStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { appointmentStatus: Record<string, string>[] } = { appointmentStatus: [] };

  protected inwardReservationController: { fromDate: string | null; toDate: string | null; calanderStatus: AppointmentStatus | null; currentReservationDTO: InwardReservationControllerCurrentReservationDTOView | null } = { fromDate: null, toDate: null, calanderStatus: null, currentReservationDTO: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigatePatientAdmit(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/inward_reservations_schedule_calendar.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-inward-reservations-schedule-calendar-xhtml');
    this.inwardReservationControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReservationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReservationController.fromDate', error); },
    });
    this.inwardReservationControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReservationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReservationController.toDate', error); },
    });
    this.inwardReservationControllerApi.getCalanderStatus().subscribe({
      next: (value) => { this.inwardReservationController.calanderStatus = value;  },
      error: (error: unknown) => { console.error('inwardReservationController.calanderStatus', error); },
    });
    this.enumControllerApi.getAppointmentStatus().subscribe({
      next: (value) => { this.enumController.appointmentStatus = value;  },
      error: (error: unknown) => { console.error('enumController.appointmentStatus', error); },
    });
    this.inwardReservationControllerApi.getCurrentReservationDTO().subscribe({
      next: (value) => { this.inwardReservationController.currentReservationDTO = value;  },
      error: (error: unknown) => { console.error('inwardReservationController.currentReservationDTO', error); },
    });
    this.enumControllerApi.getAppointmentStatus().subscribe({
      next: (value) => { this.appointmentStatusOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.appointmentStatus items', error); },
    });
  }

  protected findReservations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { calanderStatus: this.form.getRawValue().calanderStatus, fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as InwardReservationControllerFindReservationsRequest;
    this.inwardReservationControllerApi.findReservations(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('findReservations', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_eventDialog(): void {
    (document.getElementById('dlg_eventDialog') as HTMLDialogElement | null)?.show();
  }

  protected hide_eventDialog(): void {
    (document.getElementById('dlg_eventDialog') as HTMLDialogElement | null)?.close();
  }
}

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
import { AppointmentControllerApi } from '../api/appointment-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { TheatreDashboardControllerApi } from '../api/theatre-dashboard-controller.api';
import { AppointmentStatus, InwardReservationControllerCurrentReservationDTOView, InwardReservationControllerFindTheatreReservationsRequest } from '../api/models';

@Component({
  selector: 'app-theatre-schedule-calendar',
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <!-- TODO(widget): output bound to sessionController.institution.name not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToInwardAppointmentFromMenu()" [disabled]="submitting()">Make Theatre Appointment</button>
      <button type="button" (click)="navigateToTheatreDashboard()" [disabled]="submitting()">Theatre Dashboard</button>
      <button type="button" (click)="navigateToReservationCalendarFromMenu()" [disabled]="submitting()">All Reservations</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="calanderStatus" formControlName="calanderStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        @for (item of appointmentStatusOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to calanderStatus not reproduced: autoWidth -->
      <button type="button" (click)="findTheatreReservations()" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:schedule bound to theatreScheduleModel not emitted: widget_not_proven -->
      <dialog id="dlg_theatreEventDlg">
        <header>Theatre Booking Details</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <span>{{ displayValues.patientNameWithTitle }}</span>
        <span>{{ displayValues.ageAndGender }}</span>
        <span>{{ displayValues.patientMobile }}</span>
        <span>{{ displayValues.roomNo }}</span>
        <span>{{ displayValues.appointmentNumber }}</span>
        <span>{{ displayValues.reservedFrom }}</span>
        <span>{{ displayValues.reservedTo }}</span>
        <span>{{ displayValues.refDoctorNameWithTitle }}</span>
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
        <div class="d-flex justify-content-end gap-2 mt-3">
          <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to appointmentController.navigatePatientAdmit not emitted: endpoint_not_available -->
          <!-- TODO(ui_text): command_text_not_carried -->
        </div>
        <button type="button" (click)="hide_theatreEventDlg()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to inwardReservationController.theatreReservations not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(p:ajax event=eventSelect listener=#&#123;inwardReservationController.onEventSelectCal&#125; oncomplete=PF(&#39;theatreEventDlg&#39;).show(); update=dlgEventDetails) bound to inwardReservationController.theatreScheduleModel: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;theatreEventDlg&#39;).hide(); return false;) bound to offset:11306: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-secondary event=action onclick=PF(&#39;theatreEventDlg&#39;).hide(); return false;) bound to offset:11306: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class TheatreScheduleCalendarComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly appointmentStatusOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { patientNameWithTitle: string; ageAndGender: string; patientMobile: string; roomNo: string; appointmentNumber: string; reservedFrom: string; reservedTo: string; refDoctorNameWithTitle: string } = { patientNameWithTitle: '', ageAndGender: '', patientMobile: '', roomNo: '', appointmentNumber: '', reservedFrom: '', reservedTo: '', refDoctorNameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    calanderStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { appointmentStatus: Record<string, string>[] } = { appointmentStatus: [] };

  protected inwardReservationController: { fromDate: string | null; toDate: string | null; calanderStatus: AppointmentStatus | null; currentReservationDTO: InwardReservationControllerCurrentReservationDTOView | null } = { fromDate: null, toDate: null, calanderStatus: null, currentReservationDTO: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly appointmentControllerApi: AppointmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
    private readonly theatreDashboardControllerApi: TheatreDashboardControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigatePatientAdmit(path): argument binding unproven, no call emitted (source: src/main/webapp/theater/theatre_schedule_calendar.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-theater-theatre-schedule-calendar-xhtml');
    this.inwardReservationControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReservationController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReservationController.fromDate', error); },
    });
    this.inwardReservationControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReservationController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReservationController.toDate', error); },
    });
    this.inwardReservationControllerApi.getCalanderStatus().subscribe({
      next: (value) => { this.inwardReservationController.calanderStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReservationController.calanderStatus', error); },
    });
    this.enumControllerApi.getAppointmentStatus().subscribe({
      next: (value) => { this.enumController.appointmentStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.appointmentStatus', error); },
    });
    this.inwardReservationControllerApi.getCurrentReservationDTO().subscribe({
      next: (value) => { this.inwardReservationController.currentReservationDTO = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('inwardReservationController.currentReservationDTO', error); },
    });
    this.enumControllerApi.getAppointmentStatus().subscribe({
      next: (value) => { this.appointmentStatusOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.appointmentStatus items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('calanderStatus', this.appointmentStatusOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected navigateToInwardAppointmentFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentControllerApi.navigateToInwardAppointmentFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-appointment');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToInwardAppointmentFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToTheatreDashboard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/theater/theatre_schedule_calendar.xhtml)
    this.theatreDashboardControllerApi.navigateToTheatreDashboard().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToTheatreDashboard', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToReservationCalendarFromMenu(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.inwardReservationControllerApi.navigateToReservationCalendarFromMenu().subscribe({
      next: () => {
        void this.router.navigateByUrl('/inward-reservations-schedule-calendar');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToReservationCalendarFromMenu', error);
        this.submitting.set(false);
      },
    });
  }

  protected findTheatreReservations(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { calanderStatus: this.form.getRawValue().calanderStatus, fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as InwardReservationControllerFindTheatreReservationsRequest;
    this.inwardReservationControllerApi.findTheatreReservations(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('findTheatreReservations', error);
        this.submitting.set(false);
      },
    });
  }

  protected show_theatreEventDlg(): void {
    (document.getElementById('dlg_theatreEventDlg') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_theatreEventDlg(): void {
    (document.getElementById('dlg_theatreEventDlg') as HTMLDialogElement | null)?.close();
  }
}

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
import { AppointmentControllerApi } from '../api/appointment-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReservationControllerApi } from '../api/inward-reservation-controller.api';
import { AppointmentControllerReservationDTOsView, AppointmentStatus } from '../api/models';

@Component({
  selector: 'app-view-appointment',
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
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between">
                <div><label class="mt-2 mx-4">Appointment Search </label></div>
                <button type="button" (click)="navigateToReservationCalendarFromMenu()" [disabled]="submitting()">To Appointment Calendar </button>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-md-2">
                <div class="form d-flex flex-column">
                  <!-- TODO(ui_text): panel_group_attribute:id -->
                  <label>From Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="fromDate" type="text" formControlName="fromDate" />
                  <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <label>To Date</label>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="toDate" type="text" formControlName="toDate" />
                  <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
                  <hr>
                  <button type="button" (click)="searchAppointments()" [disabled]="submitting()">Search </button>
                  <!-- TODO(ui_text): command_text_not_carried -->
                  <hr>
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="appointmentNo" type="text" formControlName="appointmentNo" class="w-100" placeholder="Appointment No" />
                  <!-- TODO(widget-attributes): attributes bound to appointmentNo not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <input id="patientName" type="text" formControlName="patientName" class="w-100 mt-2" placeholder="Patient Name" />
                  <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
                  <!-- TODO(ui_text): label_not_extracted -->
                  <select id="appointmentstatus" formControlName="appointmentstatus">
                    <!-- TODO(options): not emitted: item_attributes_unsupported -->
                    @for (item of appointmentStatusOptions(); track $index) {
                      <option [ngValue]="item.value">{{ item.label }}</option>
                    }
                  </select>
                  <!-- TODO(widget-attributes): attributes bound to appointmentstatus not reproduced: autoWidth, class, filter, placeholder -->
                  <hr>
                </div>
              </div>
              <div class="col-md-10">
                <table>
                  <thead>
                    <tr>
                      <th style="width: 2em;">#</th>
                      <th style="width: 12em;">Appointment No</th>
                      <th style="width: 13em;">Reserve From</th>
                      <th style="width: 13em;">Reserve To</th>
                      <th style="width: 14em;">Procedure</th>
                      <th style="width: 12em;">Category</th>
                      <th style="width: 11em;">Appointment Date</th>
                      <th style="width: 7em;">Payment</th>
                      <th style="width: 12em;">Room</th>
                      <th>Patient</th>
                      <th style="width: 9em;">Age / Gender</th>
                      <th style="width: 10em;">Mobile</th>
                      <th style="width: 8em;">Status</th>
                      <th style="width: 260px;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (r of pageOf(appointmentController.reservationDTOs, tablePage1(), tableSize1()); track $index) {
                      <tr>
                        <td>
                            <!-- TODO(ui_text): output_label_text_not_carried -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): text_expression_not_carried -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                            /
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): element bound to appointmentController.reservationDTOs not emitted: not_modelled_in_repeat -->
                            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                        </td>
                        <td>
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
                            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:badge bound to name not emitted: widget_not_proven -->
                        </td>
                        <td>
                            <div class="d-flex gap-2">
                              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to appointmentController.navigatePatientAdmit not emitted: endpoint_not_available -->
                              &ngsp;
      <!-- TODO(widget): call bound to appointmentController.navigateToManageAppointment not emitted: endpoint_not_available -->
                            </div>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <nav class="paginator">
                  <span class="report">({{ tablePage1() + 1 }} of {{ pageCount(appointmentController.reservationDTOs, tableSize1()) }})</span>
                  <button type="button" aria-label="first" (click)="goToPage(tablePage1, 0, pageCount(appointmentController.reservationDTOs, tableSize1()))"></button>
                  <button type="button" aria-label="previous" (click)="goToPage(tablePage1, tablePage1() - 1, pageCount(appointmentController.reservationDTOs, tableSize1()))"></button>
                  @for (n of pageNumbers(appointmentController.reservationDTOs, tableSize1()); track n) {
                    <span class="ui-paginator-page" role="button" tabindex="0" (click)="tablePage1.set(n - 1)" (keydown.enter)="tablePage1.set(n - 1)">{{ n }}</span>
                  }
                  <button type="button" aria-label="next" (click)="goToPage(tablePage1, tablePage1() + 1, pageCount(appointmentController.reservationDTOs, tableSize1()))"></button>
                  <button type="button" aria-label="last" (click)="goToPage(tablePage1, pageCount(appointmentController.reservationDTOs, tableSize1()) - 1, pageCount(appointmentController.reservationDTOs, tableSize1()))"></button>
                  <select (change)="tableSize1.set(+$any($event.target).value); tablePage1.set(0)">
                    <option value="15">15</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                  </select>
                </nav>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ViewAppointmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly appointmentStatusOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    appointmentNo: [''],
    patientName: [''],
    appointmentstatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected appointmentController: { fromDate: string | null; toDate: string | null; appointmentNo: string | null; patientName: string | null; appointmentstatus: AppointmentStatus | null; reservationDTOs: AppointmentControllerReservationDTOsView[] } = { fromDate: null, toDate: null, appointmentNo: null, patientName: null, appointmentstatus: null, reservationDTOs: [] };

  protected enumController: { appointmentStatus: Record<string, string>[] } = { appointmentStatus: [] };

  protected readonly tablePage1 = signal(0);
  protected readonly tableSize1 = signal(15);

  protected pageOf<T>(rows: readonly T[] | null | undefined, page: number, size: number): T[] {
    const all = rows ?? [];
    return size > 0 ? all.slice(page * size, page * size + size) : [...all];
  }

  protected pageCount(rows: readonly unknown[] | null | undefined, size: number): number {
    return size > 0 ? Math.max(1, Math.ceil((rows ?? []).length / size)) : 1;
  }

  protected pageNumbers(rows: readonly unknown[] | null | undefined, size: number): number[] {
    return Array.from({ length: this.pageCount(rows, size) }, (_, i) => i + 1);
  }

  protected goToPage(target: { set(value: number): void }, page: number, count: number): void {
    target.set(Math.min(Math.max(page, 0), count - 1));
  }

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly appointmentControllerApi: AppointmentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReservationControllerApi: InwardReservationControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigatePatientAdmit(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/view_appointment.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageAppointment(path): argument binding unproven, no call emitted (source: src/main/webapp/inward/view_appointment.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-inward-view-appointment-xhtml');
    this.appointmentControllerApi.getFromDate().subscribe({
      next: (value) => { this.appointmentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.fromDate', error); },
    });
    this.appointmentControllerApi.getToDate().subscribe({
      next: (value) => { this.appointmentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.toDate', error); },
    });
    this.appointmentControllerApi.getAppointmentNo().subscribe({
      next: (value) => { this.appointmentController.appointmentNo = value; if (value != null) { this.form.patchValue({ appointmentNo: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.appointmentNo', error); },
    });
    this.appointmentControllerApi.getPatientName().subscribe({
      next: (value) => { this.appointmentController.patientName = value; if (value != null) { this.form.patchValue({ patientName: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.patientName', error); },
    });
    this.appointmentControllerApi.getAppointmentstatus().subscribe({
      next: (value) => { this.appointmentController.appointmentstatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.appointmentstatus', error); },
    });
    this.enumControllerApi.getAppointmentStatus().subscribe({
      next: (value) => { this.enumController.appointmentStatus = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.appointmentStatus', error); },
    });
    this.appointmentControllerApi.getReservationDTOs().subscribe({
      next: (value) => { this.appointmentController.reservationDTOs = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('appointmentController.reservationDTOs', error); },
    });
    this.enumControllerApi.getAppointmentStatus().subscribe({
      next: (value) => { this.appointmentStatusOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.appointmentStatus items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('appointmentstatus', this.appointmentStatusOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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

  protected searchAppointments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): control_condition_not_proven: bean_not_admitted: appointmentController.searchAppointments
    // business logic not yet extracted for searchAppointments — see eir::uir's module docs
    console.warn("searchAppointments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

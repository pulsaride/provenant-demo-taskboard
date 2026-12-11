import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { BookingControllerApi } from '../api/booking-controller.api';

@Component({
  selector: 'app-session-data',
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
              <div class="d-flex align-items-center justify-content-between">
                <div> View Session Data </div>
                <div>
                  <button type="button" (click)="navigateBackToBookings()" [disabled]="submitting()">Back to Channel Booking </button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="container-fluid row">
              <div class="col-4">
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <label>Speciality</label>
                <span>{{ displayValues.name }}</span>
                <label>Consultant</label>
                <span>{{ displayValues.nameWithTitle }}</span>
                <label>Session</label>
                <span>{{ displayValues.name }}</span>
                <label>Date</label>
                <span>{{ displayValues.sessionDate }}</span>
                <label>Time</label>
                <span>{{ displayValues.startingTime }}</span>
                <label>Consultant Fee</label>
                <span>{{ displayValues.channelStaffFee }}</span>
              </div>
              <div class="col-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div style="text-align: center;"> Session </div>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                    <button type="button" class="ui-button-success mb-2 w-100" (click)="navigateToNurseView()" [disabled]="submitting()">Nurse View </button>
                    <button type="button" class="ui-button-info mb-2 w-100" (click)="navigateToDoctorView()" [disabled]="submitting()">Doctor View </button>
                    <button type="button" class="ui-button-warning mb-2 w-100" (click)="navigateToSessionView()" [disabled]="submitting()">Session View </button>
                    <button type="button" class="ui-button-danger mb-2 w-100" (click)="paySelectedSession()" [disabled]="submitting()">Pay Session </button>
                    <button type="button" class="ui-button-danger mb-2 w-100" (click)="paySelectedDoctor()" [disabled]="submitting()">Pay Selected Doctor <!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --><!-- TODO(ui_text): core_tag_not_modelled:setPropertyActionListener --></button>
                    <!-- TODO(widget): f:setPropertyActionListener bound to speciality not emitted: widget_not_proven -->
                    <!-- TODO(widget): f:setPropertyActionListener bound to staff not emitted: widget_not_proven -->
                    <!-- TODO(widget): f:setPropertyActionListener bound to selectedSessionInstance not emitted: widget_not_proven -->
                    <button type="button" class="ui-button-text mb-2 w-100" (click)="navigateToPhoneView()" [disabled]="submitting()">Phone View </button>
                    <button type="button" class="ui-button-secondary w-100" (click)="navigateToUserView()" [disabled]="submitting()">User View </button>
                  </div>
                </div>
              </div>
              <div class="col-4">
                <div class="ui-panel">
                  <div class="ui-panel-titlebar">
                    <span class="ui-panel-title">
                      <div style="text-align: center;"> Day </div>
                    </span>
                  </div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                    <button type="button" class="ui-button-primary mb-2 w-100" (click)="navigateToAllPatientView()" [disabled]="submitting()">All Patient View </button>
                    <button type="button" class="ui-button-primary mb-2 w-100" (click)="navigateToAllDoctorView()" [disabled]="submitting()">All Doctor View </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class SessionDataComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; nameWithTitle: string; sessionDate: string; startingTime: string; channelStaffFee: number } = { name: '', nameWithTitle: '', sessionDate: '', startingTime: '', channelStaffFee: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly bookingControllerApi: BookingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-session-data-xhtml');
  }

  protected navigateBackToBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateBackToBookings
    // business logic not yet extracted for navigateBackToBookings — see eir::uir's module docs
    console.warn("navigateBackToBookings: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected navigateToNurseView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToNurseView
    // business logic not yet extracted for navigateToNurseView — see eir::uir's module docs
    console.warn("navigateToNurseView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected navigateToDoctorView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToDoctorView
    // business logic not yet extracted for navigateToDoctorView — see eir::uir's module docs
    console.warn("navigateToDoctorView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected navigateToSessionView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToSessionView
    // business logic not yet extracted for navigateToSessionView — see eir::uir's module docs
    console.warn("navigateToSessionView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected paySelectedSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.bookingControllerApi.paySelectedSession().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('paySelectedSession', error);
        this.submitting.set(false);
      },
    });
  }

  protected paySelectedDoctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.paySelectedDoctor
    // business logic not yet extracted for paySelectedDoctor — see eir::uir's module docs
    console.warn("paySelectedDoctor: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected navigateToPhoneView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToPhoneView
    // business logic not yet extracted for navigateToPhoneView — see eir::uir's module docs
    console.warn("navigateToPhoneView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected navigateToUserView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.navigateToUserView
    // business logic not yet extracted for navigateToUserView — see eir::uir's module docs
    console.warn("navigateToUserView: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_data.xhtml)
    this.submitting.set(false);
  }

  protected navigateToAllPatientView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.navigateToAllPatientView().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-channel-user-view');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllPatientView', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAllDoctorView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.navigateToAllDoctorView().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-channel-patient-view-today');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAllDoctorView', error);
        this.submitting.set(false);
      },
    });
  }
}

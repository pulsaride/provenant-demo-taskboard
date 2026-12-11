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
import { AppointmentActivityControllerApi } from '../api/appointment-activity-controller.api';
import { ChannelScheduleControllerApi } from '../api/channel-schedule-controller.api';

@Component({
  selector: 'app-channel-channel-scheduling-index',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"> Channel Schedule Management </span></div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <div class="d-grid gap-2 m-1">
                  <button type="button" class="ui-button-success" (click)="navigateToChannelSchedule()" [disabled]="submitting()">Channel Schedule Management</button>
                  <button type="button" class="ui-button-warning" (click)="navigateToBulkHospitalFeeEdit()" [disabled]="submitting()">Bulk Hospital Fee Editing</button>
                  <button type="button" class="ui-button-info" (click)="navigateToChannelScheduleManagement()" [disabled]="submitting()">Channel Session Management</button>
                  <button type="button" class="ui-button-warning" (click)="navigateToManageAppointmentActivities()" [disabled]="submitting()">Channel Activity Management</button>
      <!-- TODO(widget): call bound to channelScheduleController.channelSheduleForAllDoctor not emitted: endpoint_not_available -->
                  <button type="button" class="ui-button-success" (click)="navigateToListRetiredChannelSchedules()" [disabled]="submitting()">Retired Channel Schedules</button>
                </div>
              </div>
              <div class="col-10"></div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelChannelSchedulingIndexComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly gates: GateOutcomes,
    private readonly appointmentActivityControllerApi: AppointmentActivityControllerApi,
    private readonly channelScheduleControllerApi: ChannelScheduleControllerApi,
  ) {}
  // TODO(nav): outcome "/channel/all_doctor_channel?faces-redirect=true" -> /all-doctor-channel; action method channelSheduleForAllDoctor(literal): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_scheduling/index.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-scheduling-index-xhtml');
  }

  protected navigateToChannelSchedule(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelScheduleControllerApi.navigateToChannelSchedule().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-shedule');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelSchedule', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToBulkHospitalFeeEdit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelScheduleControllerApi.navigateToBulkHospitalFeeEdit().subscribe({
      next: () => {
        void this.router.navigateByUrl('/bulk-hospital-fee-edit');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToBulkHospitalFeeEdit', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelScheduleManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelScheduleControllerApi.navigateToChannelScheduleManagement().subscribe({
      next: () => {
        void this.router.navigateByUrl('/session-instance-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToChannelScheduleManagement', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToManageAppointmentActivities(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.appointmentActivityControllerApi.navigateToManageAppointmentActivities().subscribe({
      next: () => {
        void this.router.navigateByUrl('/channel-scheduling-appointment-activity-management');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageAppointmentActivities', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToListRetiredChannelSchedules(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelScheduleControllerApi.navigateToListRetiredChannelSchedules().subscribe({
      next: () => {
        void this.router.navigateByUrl('/retired-channel-shedules');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToListRetiredChannelSchedules', error);
        this.submitting.set(false);
      },
    });
  }
}

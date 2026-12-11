import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BookingControllerApi } from '../api/booking-controller.api';
import { BookingControllerAppointmentActivityView } from '../api/models';

@Component({
  selector: 'app-channel-session-activities',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, EzcompLoginComponent, FirstLoginComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <div class="d-flex justify-content-center align-items-center">
        <div class="ui-growl ui-widget" id="growl">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
      </div>
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1524')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div> <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.staff.person.nameWithTitle not emitted: endpoint_not_available --> | <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.originatingSession.name not emitted: endpoint_not_available --> | {{ bookingController.appointmentActivity?.name }} </div>
                <div class="d-flex justify-content-center align-items-center">
                  <button type="button" class="rounded-button ui-button-info" (click)="navigateBackToManageSessionQueueAtConsultantRoom()" [disabled]="submitting()">Back </button>
                  <button type="button" class="ui-button-info mx-1" (click)="navigateToChannelQueueFromConsultantRoom()" [disabled]="submitting()">Today&#39;s Sessions</button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to bookingController.billSessions not emitted: table_attributes_unsupported (column:headerText, selection) -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelSessionActivitiesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected bookingController: { appointmentActivity: BookingControllerAppointmentActivityView | null } = { appointmentActivity: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    private readonly bookingControllerApi: BookingControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-session-activities-xhtml');
    this.bookingControllerApi.getAppointmentActivity().subscribe({
      next: (value) => { this.bookingController.appointmentActivity = value;  },
      error: (error: unknown) => { console.error('bookingController.appointmentActivity', error); },
    });
  }

  protected navigateBackToManageSessionQueueAtConsultantRoom(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/channel/channel_session_activities.xhtml)
    // TODO(nav): outcome "/channel/channel_queue_session?faces-redirect=true" -> /channel-queue-session; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/channel/channel_session_activities.xhtml)
    this.bookingControllerApi.navigateBackToManageSessionQueueAtConsultantRoom().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateBackToManageSessionQueueAtConsultantRoom', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToChannelQueueFromConsultantRoom(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.navigateToChannelQueueFromConsultantRoom().subscribe({
      next: () => {
        this.facesMessages.clear();
        void this.router.navigateByUrl('/channel-queue');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToChannelQueueFromConsultantRoom', error);
        this.submitting.set(false);
      },
    });
  }
}

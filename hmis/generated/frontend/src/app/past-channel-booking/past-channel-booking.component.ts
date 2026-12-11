import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';
import { PastBookingControllerApi } from '../api/past-booking-controller.api';

@Component({
  selector: 'app-past-channel-booking',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="ui-panel">
          <div class="ui-panel-titlebar">
            <span class="ui-panel-title">
              <div class="d-flex justify-content-between align-items-center">
                <div>  Past Channel Booking </div>
                <div class="d-flex justify-content-center align-items-center">
                  <label>Select the Past Date : </label>
                  <!-- TODO(widget): p:datePicker bound to date not emitted: widget_type_unproven (onchange, placeholder, readonlyInput) -->
                </div>
                <div class="d-flex justify-content-center align-items-center">
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="navigateToViewSessionData()" [disabled]="submitting()">Consulant Room</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="navigateToManageBooking()" [disabled]="submitting()">Manage Booking</button>
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): call bound to bookingControllerViewScope.navigateToManageBookingFromChannelBooking not emitted: endpoint_not_available -->
                  <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                  <button type="button" (click)="sessionInstanceFetchFromChannelBooking()" [disabled]="submitting()">View Session</button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <div class="row">
              <div class="col-2">
                <div>
                  <div>
                    <!-- TODO(widget): p:selectOneListbox bound to speciality not emitted: widget_not_proven -->
                  </div>
                </div>
              </div>
              <div class="col-2">
                <div>
                  <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
                </div>
              </div>
              <div class="col-md-4 p-0">
                <!-- TODO(widget): p:selectOneListbox bound to selectedSessionInstance not emitted: widget_not_proven -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): text_expression_not_carried -->
              </div>
              <div class="col-4">
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      <!-- TODO(widget): output bound to pastBookingController.selectedSessionInstance.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pastBookingController.selectedSessionInstance.maxNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pastBookingController.selectedSessionInstance.endingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pastBookingController.selectedSessionInstance.specialNoticeSessionInstance not emitted: endpoint_not_available -->
                <!-- TODO(widget): p:selectOneListbox bound to selectedBillSession not emitted: widget_not_proven -->
                <!-- TODO(ui_text): text_expression_not_carried -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event= listener=#&#123;pastBookingController.fillSessionInstance()&#125; process=&#64;this update=moreInfo viewSession acBookings :#&#123;p:resolveFirstComponentWithId(&#39;acSessions&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;acBookings&#39;,view).clientId&#125;) bound to pastBookingController.date: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;pastBookingController.listnerStaffListForRowSelect&#125; process=&#64;this update=acBookings scStaff acSessions viewSession) bound to pastBookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acDate&#39;,view).clientId&#125; scStaff acBookings acSessions viewSession moreInfo) bound to pastBookingController.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;pastBookingController.fillBillSessions&#125; process=&#64;this update=acBookings acSessions viewSession moreInfo) bound to pastBookingController.selectedSessionInstance: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;pastBookingController.fillBillSessions&#125; process=&#64;this update=acBookings acSessions viewSession moreInfo) bound to pastBookingController.selectedSessionInstance: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acBookings update=manageBookingId) bound to pastBookingController.selectedBillSession: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PastChannelBookingComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected pastBookingController: { date: string | null } = { date: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
    private readonly pastBookingControllerApi: PastBookingControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageBookingFromChannelBooking(path, path): argument binding unproven, no call emitted (source: src/main/webapp/channel/past_channel_booking.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-past-channel-booking-xhtml');
    this.pastBookingControllerApi.getDate().subscribe({
      next: (value) => { this.pastBookingController.date = value; /* TODO(read): scalar_control_not_proven: pastBookingController.date */ },
      error: (error: unknown) => { console.error('pastBookingController.date', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected navigateToViewSessionData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:date:widget_type_unproven: pastBookingController.navigateToViewSessionData
    // business logic not yet extracted for navigateToViewSessionData — see eir::uir's module docs
    console.warn("navigateToViewSessionData: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /session-data; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/past_channel_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:date:widget_type_unproven: pastBookingController.navigateToManageBooking
    // business logic not yet extracted for navigateToManageBooking — see eir::uir's module docs
    console.warn("navigateToManageBooking: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/past_channel_booking.xhtml)
    this.submitting.set(false);
  }

  protected sessionInstanceFetchFromChannelBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/past_channel_booking.xhtml)
    this.bookingControllerViewScopeApi.sessionInstanceFetchFromChannelBooking().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('sessionInstanceFetchFromChannelBooking', error);
        this.submitting.set(false);
      },
    });
  }
}

import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FacesMessages } from '../messages/faces-messages.service';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ConversationContext } from '../api/conversation';
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { ItemControllerApi } from '../api/item-controller.api';

@Component({
  selector: 'app-session-instance',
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
        <div class="ui-growl ui-widget" id="msg">
          @for (message of facesMessages.list(); track $index) {
            <div class="ui-growl-item-container ui-state-highlight ui-corner-all ui-shadow" [class]="'ui-growl-' + message.severity.toLowerCase()">
              <div class="ui-growl-item">
                <div class="ui-growl-message"><span [class]="'ui-growl' + '-summary'">{{ message.summary }}</span></div>
              </div>
            </div>
          }
        </div>
        <div class="d-flex justify-content-between align-items-center bg-light" style="position: sticky; top: 0; z-index: 1000">
          <div class="my-2 mx-1" style="font-weight: bolder">
            <div class="d-flex align-items-center">
              <span>{{ displayValues.nameWithTitle }}</span>
              (
              <span>{{ displayValues.name }}</span>
              )
            </div>
            <span>{{ displayValues.name }}</span>
          </div>
          <div class="d-flex align-items-center">
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="paySelectedSessionByDates()" [disabled]="submitting()">Pay Session</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="markBillSessionForAbsent()" [disabled]="submitting()">Mark To Absent</button>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="markAsArrived()" [disabled]="submitting()">Mark Arrival </button>
            <button type="button" (click)="navigateToNurseView()" [disabled]="submitting()">Veiws</button>
            <button type="button" (click)="cancelSession()" [disabled]="submitting()">Cancel Session</button>
            <button type="button" class="ui-button-warning mx-1" (click)="reopenSessionInstance()" [disabled]="submitting()">Reopen Session</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="markSessionInstanceAsCompleted()" [disabled]="submitting()">Complete Session</button>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <button type="button" (click)="markSessionInstanceAsStarted()" [disabled]="submitting()">Start Session</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="button" (click)="navigateBackToBookingsFromSessionInstance()" [disabled]="submitting()">Back to Booking</button>
          </div>
        </div>
        <div id="global-notification" style="position: fixed; right: 10px; top:155px ; z-index: 9999; display: none; padding: 10px 20px; background-color: #28a745; color: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); "> Online booking received! </div>
        <div class="row">
          <div class="col-7">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <span>{{ displayValues.selectedBillSession }}</span>
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScope.billSessions not emitted: table_attributes_unsupported (column:filterPlaceholder, column:rendered, selection, selectionMode) -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScope.temporaryBillSessions not emitted: table_attributes_unsupported (column:filterPlaceholder) -->
            <!-- TODO(ui_text): html_element_not_carried:script -->
      <!-- TODO(widget): output bound to bookingControllerViewScope.selectedSessionInstance.id not emitted: endpoint_not_available -->
            <button type="button" (click)="loadBillSessions()" [disabled]="submitting()">loadBillSessions</button>
            <!-- TODO(ui_text): command_text_not_extracted -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScope.billSessions not emitted: table_attributes_unsupported (column:exportValue, selection, showGridlines) -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScope.billSessions not emitted: table_attributes_unsupported (column:exportValue, showGridlines) -->
            <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScope.billSessions not emitted: table_attributes_unsupported (column:rendered, sortBy) -->
          </div>
          <div class="col-5">
            <div class="row">
              <!-- TODO(ui_text): layout_attributes_unsupported:class -->
              <!-- TODO(ui_text): layout_attributes_unsupported:class -->
              <button type="button" (click)="saveSessionInstanceDetails()" [disabled]="submitting()">Save </button>
              <button type="button" (click)="navigateToEditSessionInstance()" [disabled]="submitting()">To Edit </button>
              <button type="button" (click)="navigateToEditOriginatingSession()" [disabled]="submitting()">To Edit Originating Session </button>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <label>Session Name</label>
              <!-- TODO(widget): p:inputText bound to name not emitted: widget_attributes_unsupported (disabled) -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(widget): p:datePicker bound to sessionDate not emitted: widget_type_unproven -->
              <label>Start Time</label>
              <!-- TODO(widget): p:datePicker bound to startingTime not emitted: widget_type_unproven (timeOnly) -->
              <label>End Time</label>
              <!-- TODO(widget): p:datePicker bound to endingTime not emitted: widget_type_unproven (inputStyleClass, timeOnly) -->
              <label>Max Number</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="maxNo" type="text" formControlName="maxNo" class="w-100" />
              <!-- TODO(widget-attributes): attributes bound to maxNo not reproduced: autocomplete -->
              <label>Duration in Minutes</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="duration" type="text" formControlName="duration" class="w-100" />
              <!-- TODO(widget-attributes): attributes bound to duration not reproduced: autocomplete -->
              <label>Room Number</label>
              <!-- TODO(widget): p:inputText bound to roomNo not emitted: widget_attributes_unsupported (disabled) -->
              <!-- TODO(widget): p:autoComplete bound to afterSession not emitted: entity_converter_not_proven:converter_attribute (converter, rendered) -->
              <label>Refundable</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="refundable" type="checkbox" formControlName="refundable" />
              <label>Accept Online Bookings</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="acceptOnlineBookings" type="checkbox" formControlName="acceptOnlineBookings" />
              <label>Doctor on Holiday</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="doctorHoliday" type="checkbox" formControlName="doctorHoliday" />
              <label>Paid Appointment Only</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="paidAppointmentsOnly" type="checkbox" formControlName="paidAppointmentsOnly" />
              <label>Exclude From Patient Portal</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="excludeFromPatientPortal" type="checkbox" formControlName="excludeFromPatientPortal" />
              <label>Special Notice For Session</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <textarea id="specialNoticeSessionInstance" formControlName="specialNoticeSessionInstance" class="mx-2 w-100" rows="4"></textarea>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): label_not_extracted -->
              <select id="sessionWeekday" formControlName="sessionWeekday">
                <!-- TODO(options): not emitted: item_attributes_unsupported -->
                <option [ngValue]="1">Sunday</option>
                <option [ngValue]="2">Monday</option>
                <option [ngValue]="3">Tuesday</option>
                <option [ngValue]="4">Wednesday</option>
                <option [ngValue]="5">Thursday</option>
                <option [ngValue]="6">Friday</option>
                <option [ngValue]="7">Saturday</option>
              </select>
              <!-- TODO(widget-attributes): attributes bound to sessionWeekday not reproduced: class -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="sessionDate" type="text" formControlName="sessionDate" />
              <!-- TODO(widget-attributes): attributes bound to sessionDate not reproduced: class, inputStyleClass, pattern -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <label>Reserved Numbers (Ex. 5,10,15,20)</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="reserveNumbers" type="text" formControlName="reserveNumbers" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to reserveNumbers not reproduced: autocomplete -->
              <label>Displaying Count</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="displayCount" type="text" formControlName="displayCount" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to displayCount not reproduced: autocomplete -->
              <label>Displaying Percent</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="displayPercent" type="text" formControlName="displayPercent" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to displayPercent not reproduced: autocomplete -->
              <label>Session Number</label>
              <!-- TODO(widget): p:autoComplete bound to sessionNumberGenerator not emitted: entity_converter_not_proven:source_shape -->
              <label>Credit Numbers</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="creditNumbers" type="text" formControlName="creditNumbers" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to creditNumbers not reproduced: autocomplete -->
              <label>Cash Numbers</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="cashNumbers" type="text" formControlName="cashNumbers" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to cashNumbers not reproduced: autocomplete -->
              <label>Agent Numbers</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="agencyNumbers" type="text" formControlName="agencyNumbers" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to agencyNumbers not reproduced: autocomplete -->
              <label>Reserved Name</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="reserveName" type="text" formControlName="reserveName" class="w-100 mx-2" />
              <!-- TODO(widget-attributes): attributes bound to reserveName not reproduced: autocomplete -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <label>Session Value - </label>
              <span>{{ displayValues.total }}</span>
              <label>Session Value for Foreigners - </label>
              <span>{{ displayValues.totalForForeigner }}</span>
      <!-- TODO(widget): p:dataTable bound to bookingControllerViewScope.selectedItemFees not emitted: endpoint_not_available -->
              <label>Total Professional Fee - </label>
              <span>{{ displayValues.professionalFee }}</span>
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <label>Item to add</label>
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="additionalItemToAdd" type="text" autocomplete="off" [value]="label_additionalItemToAdd()" (input)="suggest_additionalItemToAdd($any($event.target).value)" (blur)="blur_additionalItemToAdd()" />
      <ul role="listbox" [hidden]="suggestions_additionalItemToAdd().length === 0">@for (suggestion of suggestions_additionalItemToAdd(); track suggestion['value']) {<li role="option" (mousedown)="pick_additionalItemToAdd(suggestion)">{{ suggestion['label'] }}</li>}</ul>
              <!-- TODO(widget-attributes): attributes bound to additionalItemToAdd not reproduced: autocomplete_columns_not_carried, class, inputStyleClass, widgetVar -->
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <!-- TODO(ui_text): output_label_text_not_carried -->
              <button type="button" (click)="addAdditionalItems()" [disabled]="submitting()">Add Item </button>
      <!-- TODO(widget): p:dataTable bound to channelScheduleController.additionalItemsAddedForCurrentSession not emitted: endpoint_not_available -->
              <!-- TODO(ui_text): static_text_not_carried:inside_component -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
              <span>{{ displayValues.id }}</span>
              <label>Created by</label>
              <span>{{ displayValues.name }}</span>
              <label>created At</label>
              <span>{{ displayValues.createdAt }}</span>
              <label>Last Editor</label>
              <span>{{ displayValues.name }}</span>
              <label>Last Edited At</label>
              <span>{{ displayValues.editedAt }}</span>
              <label>Canceled By</label>
              <span>{{ displayValues.name }}</span>
              <label>Last Edited At</label>
              <span>{{ displayValues.cancelledAt }}</span>
              <label>Started By</label>
              <span>{{ displayValues.name }}</span>
              <label>Last Edited At</label>
              <span>{{ displayValues.startedAt }}</span>
              <label>Completed By</label>
              <span>{{ displayValues.name }}</span>
              <label>Last Completed At</label>
              <span>{{ displayValues.completedAt }}</span>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:commandButton class=ui-button-info mx-1 event=action process=&#64;this update=acBookings) bound to bookingControllerViewScope.callNextAppoinmentFromSessionInstance: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=&#64;this update=acBookings msg) bound to bookingControllerViewScope.completeAppoinmentFromSessionInstance: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-danger mx-1 event=action process=&#64;this update=acBookings) bound to bookingControllerViewScope.CancelCompleteAppoinmentFromSessionInstance: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action process=&#64;this update=acBookings) bound to bookingControllerViewScope.markBillSessionForAbsent: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=tabChange listener=#&#123;bookingControllerViewScope.loadBillSessions()&#125; update=temporaryBookings acBookings temporaryBookingCount BookingCount) bound to offset:8259: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acBookings temporaryBookingCount BookingCount) bound to bookingControllerViewScope.loadBillSessions: ajax_update_target_static:temporaryBookingCount -->
      <!-- TODO(p:commandButton event=action process=&#64;this update=acBookings temporaryBookingCount BookingCount) bound to bookingControllerViewScope.loadBillSessions: ajax_update_target_static:BookingCount -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:38099: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:51727: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info mx-2 event=action) bound to offset:52228: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-info event=action) bound to offset:67776: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to additionalItemToAdd: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-success event=action process=btnAddAdditionalItem acAdditionalItem update=:form:msg acAdditionalItem tblAdditionalItems) bound to channelScheduleController.addAdditionalItems: ajax_attribute_unsupported:class -->
      <!-- TODO(p:commandButton event=action process=btnRemoveAdditionalItem update=tblAdditionalItems) bound to channelScheduleController.removeAdditionalItems: ajax_process_target_unresolved:btnRemoveAdditionalItem -->
    </form>
  `,
})
export class SessionInstanceComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; name: string; selectedBillSession: unknown; total: number; totalForForeigner: number; professionalFee: number; id: number; createdAt: string; editedAt: string; cancelledAt: string; startedAt: string; completedAt: string } = { nameWithTitle: '', name: '', selectedBillSession: null, total: 0, totalForForeigner: 0, professionalFee: 0, id: 0, createdAt: '', editedAt: '', cancelledAt: '', startedAt: '', completedAt: '' };
  protected readonly form = this.fb.nonNullable.group({
    maxNo: [0],
    duration: [0],
    refundable: [false],
    acceptOnlineBookings: [false],
    doctorHoliday: [false],
    paidAppointmentsOnly: [false],
    excludeFromPatientPortal: [false],
    specialNoticeSessionInstance: [''],
    sessionWeekday: [0],
    sessionDate: [null as string | null],
    reserveNumbers: [''],
    displayCount: [0],
    displayPercent: [0],
    creditNumbers: [''],
    cashNumbers: [''],
    agencyNumbers: [''],
    reserveName: [''],
    additionalItemToAdd: [''],
  });


  protected channelReportController: { netTotal: number | null; grantNetTotal: number | null } = { netTotal: null, grantNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly facesMessages: FacesMessages,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
    private readonly itemControllerApi: ItemControllerApi,
  ) {}
  // TODO(nav): outcome "/channel/channel_booking?faces-redirect=true" unresolved: form_apply_not_proven:multiple_beans:bean_kind_not_admitted (source: src/main/webapp/channel/session_instance.xhtml@6670)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/session_instance.xhtml@38099)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/session_instance.xhtml@38595)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/session_instance.xhtml@51727)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/session_instance.xhtml@52228)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/session_instance.xhtml@67776)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToChangePatient(path): argument binding unproven, no call emitted (source: src/main/webapp/channel/session_instance.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageBooking(path): argument binding unproven, no call emitted (source: src/main/webapp/channel/session_instance.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToOpdBilling(path): argument binding unproven, no call emitted (source: src/main/webapp/channel/session_instance.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-session-instance-xhtml');
    this.channelReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.channelReportController.netTotal = value;  },
      error: (error: unknown) => { console.error('channelReportController.netTotal', error); },
    });
    this.channelReportControllerApi.getGrantNetTotal().subscribe({
      next: (value) => { this.channelReportController.grantNetTotal = value;  },
      error: (error: unknown) => { console.error('channelReportController.grantNetTotal', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected paySelectedSessionByDates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.paySelectedSessionByDates
    // business logic not yet extracted for paySelectedSessionByDates — see eir::uir's module docs
    console.warn("paySelectedSessionByDates: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_instance.xhtml)
    this.submitting.set(false);
  }

  protected markBillSessionForAbsent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): argument_type_unproven: bookingControllerViewScope.markBillSessionForAbsent
    // business logic not yet extracted for markBillSessionForAbsent — see eir::uir's module docs
    console.warn("markBillSessionForAbsent: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markAsArrived(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.markAsArrived
    // business logic not yet extracted for markAsArrived — see eir::uir's module docs
    console.warn("markAsArrived: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToNurseView(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/session_instance.xhtml)
    this.bookingControllerViewScopeApi.navigateToNurseView().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('navigateToNurseView', error);
        this.submitting.set(false);
      },
    });
  }

  protected cancelSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.cancelSession
    // business logic not yet extracted for cancelSession — see eir::uir's module docs
    console.warn("cancelSession: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected reopenSessionInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.reopenSessionInstance
    // business logic not yet extracted for reopenSessionInstance — see eir::uir's module docs
    console.warn("reopenSessionInstance: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markSessionInstanceAsCompleted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.markSessionInstanceAsCompleted
    // business logic not yet extracted for markSessionInstanceAsCompleted — see eir::uir's module docs
    console.warn("markSessionInstanceAsCompleted: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markSessionInstanceAsStarted(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.markSessionInstanceAsStarted
    // business logic not yet extracted for markSessionInstanceAsStarted — see eir::uir's module docs
    console.warn("markSessionInstanceAsStarted: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateBackToBookingsFromSessionInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.navigateBackToBookingsFromSessionInstance
    // business logic not yet extracted for navigateBackToBookingsFromSessionInstance — see eir::uir's module docs
    console.warn("navigateBackToBookingsFromSessionInstance: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking-by-date; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/session_instance.xhtml)
    this.submitting.set(false);
  }

  protected loadBillSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerViewScopeApi.loadBillSessions().subscribe({
      next: () => {
        this.facesMessages.clear();
        this.reload_acBookings();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        this.facesMessages.clear();
        console.error('loadBillSessions', error);
        this.submitting.set(false);
      },
    });
  }

  protected saveSessionInstanceDetails(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.saveSessionInstanceDetails
    // business logic not yet extracted for saveSessionInstanceDetails — see eir::uir's module docs
    console.warn("saveSessionInstanceDetails: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected navigateToEditSessionInstance(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.navigateToEditSessionInstance
    // business logic not yet extracted for navigateToEditSessionInstance — see eir::uir's module docs
    console.warn("navigateToEditSessionInstance: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/session_instance.xhtml)
    this.submitting.set(false);
  }

  protected navigateToEditOriginatingSession(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingControllerViewScope.navigateToEditOriginatingSession
    // business logic not yet extracted for navigateToEditOriginatingSession — see eir::uir's module docs
    console.warn("navigateToEditOriginatingSession: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/channel/session_instance.xhtml)
    this.submitting.set(false);
  }

  protected addAdditionalItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelScheduleController.addAdditionalItems
    // business logic not yet extracted for addAdditionalItems — see eir::uir's module docs
    console.warn("addAdditionalItems: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  private reload_acBookings(): void {
  }

  protected readonly suggestions_additionalItemToAdd = signal<readonly Record<string, string>[]>([]);
  protected readonly label_additionalItemToAdd = signal<string>('');

  protected suggest_additionalItemToAdd(text: string): void {
    this.label_additionalItemToAdd.set(text);
    this.form.get('additionalItemToAdd')?.setValue('');
    if (text.length < 1) {
      this.suggestions_additionalItemToAdd.set([]);
      return;
    }
    this.itemControllerApi.getCompleteAllServicesAndInvestigations({ query: text }).subscribe({
      next: (list) => this.suggestions_additionalItemToAdd.set(list ?? []),
      error: (error: unknown) => console.error('completeAllServicesAndInvestigations', error),
    });
  }

  protected pick_additionalItemToAdd(suggestion: Record<string, string>): void {
    this.label_additionalItemToAdd.set(suggestion['label']);
    this.form.get('additionalItemToAdd')?.setValue(suggestion['value']);
    this.suggestions_additionalItemToAdd.set([]);
  }

  protected blur_additionalItemToAdd(): void {
    this.suggestions_additionalItemToAdd.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('additionalItemToAdd')?.value === '') {
      this.label_additionalItemToAdd.set('');
    }
  }
}

import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';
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
import { BookingControllerApi } from '../api/booking-controller.api';
import { BookingControllerViewScopeApi } from '../api/booking-controller-view-scope.api';

@Component({
  selector: 'app-channel-booking',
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
      <button type="button" (click)="makeNull()" [disabled]="submitting()">To Add Booking</button>
      <button type="button" (click)="navigateToAddBooking()" [disabled]="submitting()">To Add Booking</button>
      <button type="button" (click)="navigateToViewSessionData()" [disabled]="submitting()">View Session Data</button>
      <!-- TODO(widget): call bound to bookingControllerViewScope.navigateToManageSessionInstance not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to bookingControllerViewScope.navigateToManageBookingFromChannelBooking not emitted: endpoint_not_available -->
      <button type="button" (click)="navigateToViewSessionData()" [disabled]="submitting()">Consulant Room</button>
      <button type="button" (click)="navigateToManageBooking()" [disabled]="submitting()">Manage Booking</button>
      <button type="button" (click)="sessionInstanceFetchFromChannelBooking()" [disabled]="submitting()">Add Channel Booking</button>
      <button type="button" (click)="markAsArrived()" [disabled]="submitting()">Mark Arrival </button>
      <button type="button" (click)="markAsNotArrived()" [disabled]="submitting()">Mark Not Arrival </button>
      <dialog id="dlg_cancelDialog">
        <header>Confirmation</header>
        <p>Are you sure you want to cancel the selected sessions?</p>
      <!-- TODO(widget): call bound to bookingControllerViewScope.multipleSessionCancellation not emitted: endpoint_not_available -->
        <button type="button" (click)="hide_cancelDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:id -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:responsive -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:severity -->
      <!-- TODO(p:confirmDialog) bound to p:confirmDialog: dialog_attribute_noted:showEffect -->
      <dialog id="dlg_sessionCancellationWidget">
      <!-- TODO(widget): output bound to bookingController.staff.person.nameWithTitle not emitted: endpoint_not_available -->
      <!-- TODO(widget): call bound to bookingControllerViewScope.multipleSessionCancellation not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to bookingController.sessionInstances not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection, selectionMode) -->
        <button type="button" (click)="hide_sessionCancellationWidget()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <dialog id="dlg_holidayMarkWidget">
      <!-- TODO(widget): output bound to bookingController.staff.person.nameWithTitle not emitted: endpoint_not_available -->
        <button type="button" (click)="markHolidayForSessionInstances()">Mark</button>
        <button type="button" (click)="markHolidayForSessionInstances()">Unmark</button>
      <!-- TODO(widget): p:dataTable bound to bookingController.sessionInstances not emitted: table_attributes_unsupported (column:headerText, column:selectionBox, selection, selectionMode) -->
        <button type="button" (click)="hide_holidayMarkWidget()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:selectOneListbox bound to speciality not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
      <!-- TODO(widget): p:selectOneListbox bound to selectedSessionInstance not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.maxNo not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.endingTime not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:selectOneListbox bound to selectedBillSession not emitted: widget_not_proven -->
      <!-- TODO(widget): output bound to bookingController.selectedSessionInstance.id not emitted: endpoint_not_available -->
      <button type="button" (click)="fillBillSessions()" [disabled]="submitting()">fillBillSessions</button>
      <!-- TODO(ui_text): command_text_not_extracted -->
      <!-- TODO(p:commandButton class=mx-1 event=action oncomplete=PF(&#39;holidayMarkWidget&#39;).show() update=dialogContentForHolidayMark doctorNameForHoliday) bound to offset:9046: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;cancelDialog&#39;).hide(); process=&#64;this update=dialogContentForCancellation growl) bound to bookingControllerViewScope.multipleSessionCancellation: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;cancelDialog&#39;).hide(); return false;) bound to offset:12197: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=PF(&#39;cancelDialog&#39;).hide(); return false;) bound to offset:12197: ajax_script_not_carried:onclick -->
      <!-- TODO(p:ajax event=close update=acSessions) bound to offset:12569: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-3 event=action onclick=PF(&#39;cancelDialog&#39;).show(); update=growl dialogContentForCancellation) bound to offset:13199: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action update=growl dialogContentForCancellation) bound to bookingControllerViewScope.multipleSessionCancellation: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=close update=acSessions) bound to offset:16335: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=mx-3 event=action update=dialogContentForHolidayMark growl) bound to bookingController.markHolidayForSessionInstances: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingController.listnerStaffListForRowSelect&#125; process=&#64;this update=acBookings scStaff acSessions pnlArrived moreInfo) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;bookingController.listnerStaffListForRowSelect&#125; process=&#64;this update=acBookings scStaff acSessions pnlArrived moreInfo) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingController.generateSessions&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acSessions&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;acBookings&#39;,view).clientId&#125; moreInfo) bound to bookingController.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click listener=#&#123;bookingController.generateSessions&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;acSessions&#39;,view).clientId&#125; #&#123;p:resolveFirstComponentWithId(&#39;acBookings&#39;,view).clientId&#125; moreInfo) bound to bookingController.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change listener=#&#123;bookingController.fillBillSessions&#125; process=&#64;this update=pnlArrived acBookings acSessions btnAddBooking manageBookingId moreInfo) bound to bookingController.selectedSessionInstance: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=acBookings update=test manageBookingId) bound to bookingController.selectedBillSession: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBookingComponent implements OnDestroy {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly bookingControllerViewScopeApi: BookingControllerViewScopeApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageBookingFromChannelBooking(path, path): argument binding unproven, no call emitted (source: src/main/webapp/channel/channel_booking.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToManageSessionInstance(path): argument binding unproven, no call emitted (source: src/main/webapp/channel/channel_booking.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-booking-xhtml');
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToAddBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking.xhtml)
    this.bookingControllerApi.navigateToAddBooking().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToAddBooking', error);
        this.submitting.set(false);
      },
    });
  }

  protected navigateToViewSessionData(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateToViewSessionData
    // business logic not yet extracted for navigateToViewSessionData — see eir::uir's module docs
    console.warn("navigateToViewSessionData: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /session-data; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/channel_booking.xhtml)
    this.submitting.set(false);
  }

  protected navigateToManageBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking.xhtml)
    this.bookingControllerApi.navigateToManageBooking().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToManageBooking', error);
        this.submitting.set(false);
      },
    });
  }

  protected sessionInstanceFetchFromChannelBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking.xhtml)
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

  protected markAsArrived(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.markAsArrived().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsArrived', error);
        this.submitting.set(false);
      },
    });
  }

  protected markAsNotArrived(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.markAsNotArrived().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('markAsNotArrived', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillBillSessions(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.bookingControllerApi.fillBillSessions().subscribe({
      next: () => {
        this.reload_acBookings();
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillBillSessions', error);
        this.submitting.set(false);
      },
    });
  }

  protected markHolidayForSessionInstances(): void {
    this.bookingControllerApi.markHolidayForSessionInstances().subscribe({
      next: () => { this.reload_dialogContentForHolidayMark(); },
      error: (error: unknown) => { console.error('markHolidayForSessionInstances', error); },
    });
  }

  private reload_acBookings(): void {
  }

  private reload_dialogContentForHolidayMark(): void {
  }

  protected show_cancelDialog(): void {
    (document.getElementById('dlg_cancelDialog') as HTMLDialogElement | null)?.show();
  }

  protected hide_cancelDialog(): void {
    (document.getElementById('dlg_cancelDialog') as HTMLDialogElement | null)?.close();
  }

  protected show_sessionCancellationWidget(): void {
    (document.getElementById('dlg_sessionCancellationWidget') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_sessionCancellationWidget(): void {
    (document.getElementById('dlg_sessionCancellationWidget') as HTMLDialogElement | null)?.close();
  }

  protected show_holidayMarkWidget(): void {
    (document.getElementById('dlg_holidayMarkWidget') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_holidayMarkWidget(): void {
    (document.getElementById('dlg_holidayMarkWidget') as HTMLDialogElement | null)?.close();
  }
}

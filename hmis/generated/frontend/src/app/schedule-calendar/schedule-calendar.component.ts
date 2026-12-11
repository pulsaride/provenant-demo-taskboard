import { ChangeDetectionStrategy, Component } from '@angular/core';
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

@Component({
  selector: 'app-schedule-calendar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="findSessionsForCalendar()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to consultant not emitted: widget_type_mismatch -->
      <button type="submit" [disabled]="submitting()">Find Sessions </button>
      <!-- TODO(widget): ui:repeat bound to bookingControllerViewScope.channelModel.events not emitted: repeat_source_unproven -->
      <!-- TODO(widget): p:schedule bound to channelModel not emitted: widget_not_proven -->
      <dialog id="dlg_eventDialog">
        <header>Session Details</header>
        <!-- TODO(ui_text): panel_group_attribute:id -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <div class="d-flex justify-content-end mt-3">
      <!-- TODO(widget): call bound to bookingController.navigateChannelBookingViewFromChannelBookingByDate not emitted: endpoint_not_available -->
        </div>
        <button type="button" (click)="hide_eventDialog()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:closeOnEscape -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:hideEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:onShow -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:position -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:showEffect -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(p:ajax event= process=&#64;this update=specialityStaff) bound to specialityController.completeDoctorSpeciality: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-warning event=action) bound to bookingControllerViewScope.findSessionsForCalendar: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event= process=&#64;this update=schedule test) bound to bookingControllerViewScope.findSessionsForCalendar: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=dateSelect listener=#&#123;bookingControllerViewScope.onDateSelect(selectEvent)&#125; oncomplete=PF(&#39;eventDialog&#39;).show(); update=eventDetails) bound to bookingControllerViewScope.channelModel: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=eventSelect listener=#&#123;bookingControllerViewScope.onEventSelectCal&#125; oncomplete=PF(&#39;eventDialog&#39;).show(); update=eventDetails) bound to bookingControllerViewScope.channelModel: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ScheduleCalendarComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateChannelBookingViewFromChannelBookingByDate(path, path, path): argument binding unproven, no call emitted (source: src/main/webapp/channel/schedule_calendar.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-schedule-calendar-xhtml');
  }

  protected findSessionsForCalendar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: bookingControllerViewScope.findSessionsForCalendar
    // business logic not yet extracted for findSessionsForCalendar — see eir::uir's module docs
    console.warn("findSessionsForCalendar: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_eventDialog(): void {
    (document.getElementById('dlg_eventDialog') as HTMLDialogElement | null)?.show();
  }

  protected hide_eventDialog(): void {
    (document.getElementById('dlg_eventDialog') as HTMLDialogElement | null)?.close();
  }
}

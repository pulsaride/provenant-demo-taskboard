import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { BookingPastControllerApi } from '../api/booking-past-controller.api';

@Component({
  selector: 'app-channel-booking-past-old',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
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
        <table>
          <!-- TODO(ui_text): layout_id_not_carried -->
          <tbody>
            <tr>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Speciality</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:selectOneListbox bound to speciality not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Consultant</span></div>
                  <div class="ui-panel-content">
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:selectOneListbox bound to staff not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Session</span></div>
                  <div class="ui-panel-content">
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="date" type="text" formControlName="date" />
                    <!-- TODO(widget-attributes): attributes bound to date not reproduced: navigator, pattern -->
                    <table>
                      <tbody>
                        <tr>
                          <td>
                            <!-- TODO(widget): p:selectOneListbox bound to selectedServiceSession not emitted: widget_not_proven -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </td>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to bookingPastController.billSessions not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <!-- TODO(ui_text): layout_incomplete_row -->
        <div class="ui-panel">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <label>Patient Name</label>
            <span>{{ displayValues.nameWithTitle }}</span>
            <label>Booking Id</label>
            <span>{{ displayValues.bookingId }}</span>
            <label>Payment Method</label>
            <span>{{ displayValues.paymentMethod }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.name }}</span>
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.agentRefNo }}</span>
            <label>Booking User</label>
            <span>{{ displayValues.nameWithTitle }}</span>
            <label>Booked At</label>
            <span>{{ displayValues.createdAt }}</span>
            <label>Consultant</label>
            <span>{{ displayValues.nameWithTitle }}</span>
            <label>Appointment Date</label>
            <span>{{ displayValues.sessionDate }}</span>
            <label>Appointment Time</label>
            <span>{{ displayValues.sessionTime }}</span>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <label>Paid Amount</label>
            <label>Previous Repay</label>
            <label>Doctor Fee</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <label>Institution</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Total</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <label>Paid Amount</label>
            <label>Previous Repay</label>
            <label>Repayment</label>
            <label>Doctor Fee</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <label>Institution</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Total</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <!-- TODO(ui_text): layout_id_not_carried -->
            <label>To Pay</label>
            <label>Doctor Fee</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <label>Institution</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <label>Total</label>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <button type="button" (click)="settleCredit()" [disabled]="submitting()">Settle Credit</button>
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <label>Name</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="name" type="text" formControlName="name" />
            <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
            <label>Patient</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="phone" type="text" formControlName="phone" />
            <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
            <label>Mark As Absent</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="absent" type="checkbox" formControlName="absent" />
            <button type="button" (click)="updatePatient()" [disabled]="submitting()">Update</button>
            <!-- TODO(widget): p:dataTable bound to channelsearch.billSessions not emitted: repeat_source_unproven -->
            <!-- TODO(ui_text): static_text_not_carried:inside_component -->
            <button type="button" (click)="nurse()" [disabled]="submitting()">Nurse View  </button>
            <button type="button" (click)="doctor()" [disabled]="submitting()">Doctor View  </button>
            <button type="button" (click)="session()" [disabled]="submitting()">Session View  </button>
            <button type="button" (click)="phone()" [disabled]="submitting()">Phone View  </button>
            <button type="button" (click)="user()" [disabled]="submitting()">User View  </button>
          </div>
        </div>
      }
      <button type="button" routerLink="/channel-booking-past">channel-booking-past</button>
      <!-- TODO(f:ajax event=change process=&#64;this update=scStaff tbl bSession ) bound to bookingPastController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=change process=&#64;this update=tbl bSession) bound to bookingPastController.staff: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=scStaff update=tbl bSession) bound to date: ajax_process_target_unresolved:scStaff -->
      <!-- TODO(f:ajax event=change process=&#64;this scStaff date update=:#&#123;p:resolveFirstComponentWithId(&#39;bSession&#39;,view).clientId&#125; ) bound to bookingPastController.selectedServiceSession: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;detail&#39;,view).clientId&#125;) bound to bookingPastController.billSessions: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=&#64;this hos tax age update=tot) bound to channelBillController.doctorFee.repayment.feeValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=doc hos &#64;this age update=tot) bound to channelBillController.tax.repayment.feeValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=keyup process=doc hos tax &#64;this update=tot) bound to channelBillController.agentPay.repayment.feeValue: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=dateSelect process=&#64;this update=bSessionSearch) bound to offset:19690: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelBookingPastOldComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { nameWithTitle: string; bookingId: string; paymentMethod: unknown; name: string; agentRefNo: string; createdAt: string; sessionDate: string; sessionTime: string } = { nameWithTitle: '', bookingId: '', paymentMethod: null, name: '', agentRefNo: '', createdAt: '', sessionDate: '', sessionTime: '' };
  protected readonly form = this.fb.nonNullable.group({
    date: [null as string | null],
    name: [''],
    phone: [''],
    absent: [false],
  });


  protected bookingPastController: { date: string | null } = { date: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly bookingPastControllerApi: BookingPastControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-booking-past-old-xhtml');
    this.bookingPastControllerApi.getDate().subscribe({
      next: (value) => { this.bookingPastController.date = value; if (value != null) { this.form.patchValue({ date: value }); } },
      error: (error: unknown) => { console.error('bookingPastController.date', error); },
    });
  }

  protected settleCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): ajax_process_target_unresolved:setBtn: channelBillController.settleCredit
    // business logic not yet extracted for settleCredit — see eir::uir's module docs
    console.warn("settleCredit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updatePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.updatePatient
    // business logic not yet extracted for updatePatient — see eir::uir's module docs
    console.warn("updatePatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected nurse(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.nurse
    // business logic not yet extracted for nurse — see eir::uir's module docs
    console.warn("nurse: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past_old.xhtml)
    this.submitting.set(false);
  }

  protected doctor(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.doctor
    // business logic not yet extracted for doctor — see eir::uir's module docs
    console.warn("doctor: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past_old.xhtml)
    this.submitting.set(false);
  }

  protected session(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.session
    // business logic not yet extracted for session — see eir::uir's module docs
    console.warn("session: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past_old.xhtml)
    this.submitting.set(false);
  }

  protected phone(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.phone
    // business logic not yet extracted for phone — see eir::uir's module docs
    console.warn("phone: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past_old.xhtml)
    this.submitting.set(false);
  }

  protected user(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingPastController.user
    // business logic not yet extracted for user — see eir::uir's module docs
    console.warn("user: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/channel_booking_past_old.xhtml)
    this.submitting.set(false);
  }
}

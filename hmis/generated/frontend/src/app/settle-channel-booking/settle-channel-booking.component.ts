import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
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
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-settle-channel-booking',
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
                Manage Booking
                <div class="d-flex gap-2">
                  <button type="button" (click)="navigateToAddBooking()" [disabled]="submitting()">Add New Booking</button>
                  <button type="button" (click)="navigateBackToBookings()" [disabled]="submitting()">Back to Bookings</button>
                </div>
              </div>
            </span>
          </div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="settleCreditWithCash()" [disabled]="submitting()">Settle</button>
            <label>Select Bank</label>
            <label>:</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="institution" formControlName="institution">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              @for (item of banksOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <label>:</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="no" type="text" formControlName="no" />
            <!-- TODO(widget-attributes): attributes bound to no not reproduced: autocomplete -->
            <button type="button" (click)="settleCreditWithCard()" [disabled]="submitting()">Settle</button>
            <label>Staff</label>
            <label>:</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="toStaff" formControlName="toStaff">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to toStaff not reproduced: filter, filterMatchMode -->
            <label>Credit Company</label>
            <label>:</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="creditCompany" formControlName="creditCompany">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              @for (item of creditCompanyOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to creditCompany not reproduced: filter, filterMatchMode -->
            <button type="button" (click)="settleCreditWithCredit()" [disabled]="submitting()">Settle</button>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <label class="m-2">Paper Type</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="channelBillPaperType" formControlName="channelBillPaperType">
              <option [ngValue]="null">Please Select Paper Type</option>
              @for (item of paperTypesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget): ui:repeat bound to sessionController.departmentPreference.channellingBillCopiesList not emitted: repeat_source_unproven -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=itemSelect process=&#64;this update=gpSettleBillPreview) bound to channelBillPaperType: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button event=action process=&#64;this update=gpSettleBillPreview) bound to offset:7547: ajax_owner_not_emitted -->
    </form>
  `,
})
export class SettleChannelBookingComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly banksOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompanyOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    no: [''],
    toStaff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCompany: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    channelBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/settle_channel_booking.xhtml@7953)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-settle-channel-booking-xhtml');
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  protected navigateToAddBooking(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/channel/settle_channel_booking.xhtml)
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

  protected navigateBackToBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:paymentMethodData.cheque.date:widget_type_unproven: bookingController.navigateBackToBookings
    // business logic not yet extracted for navigateBackToBookings — see eir::uir's module docs
    console.warn("navigateBackToBookings: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/settle_channel_booking.xhtml)
    this.submitting.set(false);
  }

  protected settleCreditWithCash(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.settleCreditWithCash
    // business logic not yet extracted for settleCreditWithCash — see eir::uir's module docs
    console.warn("settleCreditWithCash: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleCreditWithCard(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.settleCreditWithCard
    // business logic not yet extracted for settleCreditWithCard — see eir::uir's module docs
    console.warn("settleCreditWithCard: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleCreditWithCredit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.settleCreditWithCredit
    // business logic not yet extracted for settleCreditWithCredit — see eir::uir's module docs
    console.warn("settleCreditWithCredit: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

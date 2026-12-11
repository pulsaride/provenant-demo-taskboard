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
import { ChannelStaffPaymentBillControllerApi } from '../api/channel-staff-payment-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-payment-session',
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
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="navigateBackToBookings()" [disabled]="submitting()">Back to Channel Booking</button>
        <button type="button" (click)="navigateToViewSessionData()" [disabled]="submitting()">Back to Session Data</button>
        <label>Speciality</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Staff</label>
        <label>:</label>
        <span>{{ displayValues.nameWithTitle }}</span>
        <label>Session</label>
        <label>:</label>
        <span>{{ displayValues.name }}</span>
        <label>Date</label>
        <label>:</label>
        <span>{{ displayValues.sessionDate }}</span>
        <label>Payment Method</label>
        <label>:</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <button type="button" (click)="calculateSessionDueFees()" [disabled]="submitting()">Process</button>
        <button type="button" (click)="makenull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to channelStaffPaymentBillController.dueBillFees not emitted: table_attributes_unsupported (ajax, column:rendered, column:selectionBox, selection) -->
        <label>Total Due</label>
        <span>{{ displayValues.totalDue }}</span>
        <label>Paying This time</label>
        <button type="button" (click)="settleSessionPaymentBill()" [disabled]="submitting()">Pay Doctor</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makenull()" [disabled]="submitting()">New Bill</button>
      }
      <!-- TODO(f:ajax event=rowSelectCheckbox listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowUnselectCheckbox listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=toggleSelect listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowSelect listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelPaymentSessionComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { name: string; nameWithTitle: string; sessionDate: string; totalDue: number } = { name: '', nameWithTitle: '', sessionDate: '', totalDue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelStaffPaymentBillController: { paymentMethod: PaymentMethod | null; totalDue: number | null } = { paymentMethod: null, totalDue: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelStaffPaymentBillControllerApi: ChannelStaffPaymentBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-payment-session-xhtml');
    this.channelStaffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.paymentMethod = value; if (value) { this.form.patchValue(value as unknown as typeof this.form.value); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.channelStaffPaymentBillControllerApi.getTotalDue().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.totalDue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.totalDue', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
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
    // TODO(nav): every outcome of this action leads to /channel-booking; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/channel_payment_session.xhtml)
    this.submitting.set(false);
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
    // TODO(nav): every outcome of this action leads to /session-data; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/channel/channel_payment_session.xhtml)
    this.submitting.set(false);
  }

  protected calculateSessionDueFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: channelStaffPaymentBillController.calculateSessionDueFees
    // business logic not yet extracted for calculateSessionDueFees — see eir::uir's module docs
    console.warn("calculateSessionDueFees: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makenull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelStaffPaymentBillController.makenull
    // business logic not yet extracted for makenull — see eir::uir's module docs
    console.warn("makenull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleSessionPaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): scalar_control_not_proven: channelStaffPaymentBillController.settleSessionPaymentBill
    // business logic not yet extracted for settleSessionPaymentBill — see eir::uir's module docs
    console.warn("settleSessionPaymentBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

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
import { WorkingTimeControllerApi } from '../api/working-time-controller.api';
import { PaymentMethod, WorkingTimeControllerWorkingTimeForPaymentView } from '../api/models';

@Component({
  selector: 'app-pay-doctor',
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
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
        <button type="button" (click)="selectStaffForOpdPaymentForShifts()" [disabled]="submitting()">Process Shift Payments</button>
        <button type="button" (click)="selectStaffForOpdPaymentForAll()" [disabled]="submitting()">Process All Due Payments</button>
        <button type="button" (click)="searchOpdProfessionalPayments()" [disabled]="submitting()">List Completed Payments</button>
        <!-- TODO(widget): f:setPropertyActionListener bound to staff not emitted: widget_not_proven -->
        <label>Speciality</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="speciality" formControlName="speciality" (change)="ajax_speciality_change()">
          <option [ngValue]="null">All</option>
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: class, filter, filterMatchMode -->
        <label>Doctor / Staff</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="staff" formControlName="staff">
          <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
        </select>
        <!-- TODO(widget-attributes): attributes bound to staff not reproduced: class, filter, filterMatchMode -->
        <button type="button" (click)="navigateBackToDoctorSelect()" [disabled]="submitting()">Back</button>
        <label>Doctor</label>
      <!-- TODO(widget): output bound to workingTimeController.staff.person.name not emitted: endpoint_not_available -->
        <label>Speciality</label>
      <!-- TODO(widget): output bound to workingTimeController.staff.speciality.name not emitted: endpoint_not_available -->
        <label>ID</label>
      <!-- TODO(widget): output bound to workingTimeController.staff.id not emitted: endpoint_not_available -->
        <label>Shift Start</label>
        <span>{{ workingTimeController.workingTimeForPayment?.startRecord?.recordTimeStamp }}</span>
        <label>Shift End</label>
        <span>{{ workingTimeController.workingTimeForPayment?.endRecord?.recordTimeStamp }}</span>
        <label>Payment Method</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paymentMethod" formControlName="paymentMethod">
          @for (item of paymentMethodsForMakingProfessionalPaymentsOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
        <label>Total Value Paying</label>
        <span>{{ displayValues.totalStaffWorkingPayment }}</span>
        <button type="button" (click)="calculateStaffPayments()" [disabled]="submitting()">Calculate</button>
        <button type="button" (click)="settleStaffPayments()" [disabled]="submitting()">Pay</button>
        <label class="font-weight-bold text-primary bg-light p-2">Description</label>
        <label class="font-weight-bold text-primary bg-light p-2">Rate</label>
        <label class="font-weight-bold text-primary bg-light p-2">Quantity</label>
        <label class="font-weight-bold text-primary bg-light p-2">Value</label>
        <label>Bill Fee Value</label>
      <!-- TODO(widget): p:dataTable bound to workingTimeController.staffBillFeesForPayment not emitted: endpoint_not_available -->
        <span>{{ displayValues.staffBillFeesForPaymentCount }}</span>
        <span>{{ displayValues.billFeeValue }}</span>
        <label>Admission Fee Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="admissionRate" type="text" formControlName="admissionRate" />
        <span>{{ displayValues.admissionCount }}</span>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="admissionFeeValue" type="text" formControlName="admissionFeeValue" />
        <label>Shift Payment Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="shiftPaymentValue" type="text" formControlName="shiftPaymentValue" />
        <label>Other Fee Value</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="otherFeeValue" type="text" formControlName="otherFeeValue" />
        <label class="m-2">Paper Type</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="opdBillPaperType" formControlName="opdBillPaperType">
          <option [ngValue]="null">Please Select Paper Type</option>
          @for (item of paperTypesOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(widget-attributes): attributes bound to opdBillPaperType not reproduced: class -->
      }
      <!-- TODO(p:commandButton class=ui-button-danger m-2 event=action) bound to workingTimeController.selectStaffForOpdPaymentForAll: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class PayDoctorComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsForMakingProfessionalPaymentsOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paperTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalStaffWorkingPayment: number; staffBillFeesForPaymentCount: number; billFeeValue: number; admissionCount: number } = { totalStaffWorkingPayment: 0, staffBillFeesForPaymentCount: 0, billFeeValue: 0, admissionCount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    speciality: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    admissionRate: [0],
    admissionFeeValue: [0],
    shiftPaymentValue: [0],
    otherFeeValue: [0],
    opdBillPaperType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForMakingProfessionalPayments: Record<string, string>[] } = { paymentMethodsForMakingProfessionalPayments: [] };

  protected workingTimeController: { workingTimeForPayment: WorkingTimeControllerWorkingTimeForPaymentView | null; paymentMethod: PaymentMethod | null; totalStaffWorkingPayment: number | null; billFeeValue: number | null; admissionRate: number | null; admissionFeeValue: number | null; shiftPaymentValue: number | null; otherFeeValue: number | null } = { workingTimeForPayment: null, paymentMethod: null, totalStaffWorkingPayment: null, billFeeValue: null, admissionRate: null, admissionFeeValue: null, shiftPaymentValue: null, otherFeeValue: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly workingTimeControllerApi: WorkingTimeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-opd-pay-doctor-xhtml');
    this.workingTimeControllerApi.getWorkingTimeForPayment().subscribe({
      next: (value) => { this.workingTimeController.workingTimeForPayment = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.workingTimeForPayment', error); },
    });
    this.workingTimeControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.workingTimeController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForMakingProfessionalPayments().subscribe({
      next: (value) => { this.enumController.paymentMethodsForMakingProfessionalPayments = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForMakingProfessionalPayments', error); },
    });
    this.workingTimeControllerApi.getTotalStaffWorkingPayment().subscribe({
      next: (value) => { this.workingTimeController.totalStaffWorkingPayment = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.totalStaffWorkingPayment', error); },
    });
    this.workingTimeControllerApi.getBillFeeValue().subscribe({
      next: (value) => { this.workingTimeController.billFeeValue = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.billFeeValue', error); },
    });
    this.workingTimeControllerApi.getAdmissionRate().subscribe({
      next: (value) => { this.workingTimeController.admissionRate = value; /* TODO(read): scalar_control_not_proven: workingTimeController.admissionRate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.admissionRate', error); },
    });
    this.workingTimeControllerApi.getAdmissionFeeValue().subscribe({
      next: (value) => { this.workingTimeController.admissionFeeValue = value; /* TODO(read): scalar_control_not_proven: workingTimeController.admissionFeeValue */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.admissionFeeValue', error); },
    });
    this.workingTimeControllerApi.getShiftPaymentValue().subscribe({
      next: (value) => { this.workingTimeController.shiftPaymentValue = value; /* TODO(read): scalar_control_not_proven: workingTimeController.shiftPaymentValue */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.shiftPaymentValue', error); },
    });
    this.workingTimeControllerApi.getOtherFeeValue().subscribe({
      next: (value) => { this.workingTimeController.otherFeeValue = value; /* TODO(read): scalar_control_not_proven: workingTimeController.otherFeeValue */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('workingTimeController.otherFeeValue', error); },
    });
    this.enumControllerApi.getPaymentMethodsForMakingProfessionalPayments().subscribe({
      next: (value) => { this.paymentMethodsForMakingProfessionalPaymentsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForMakingProfessionalPayments items', error); },
    });
    this.enumControllerApi.getPaperTypes$2().subscribe({
      next: (value) => { this.paperTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paperTypes~2 items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paymentMethod', this.paymentMethodsForMakingProfessionalPaymentsOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected selectStaffForOpdPaymentForShifts(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.selectStaffForOpdPaymentForShifts
    // business logic not yet extracted for selectStaffForOpdPaymentForShifts — see eir::uir's module docs
    console.warn("selectStaffForOpdPaymentForShifts: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/pay_doctor.xhtml)
    this.submitting.set(false);
  }

  protected selectStaffForOpdPaymentForAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.selectStaffForOpdPaymentForAll
    // business logic not yet extracted for selectStaffForOpdPaymentForAll — see eir::uir's module docs
    console.warn("selectStaffForOpdPaymentForAll: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/opd/pay_doctor.xhtml)
    this.submitting.set(false);
  }

  protected searchOpdProfessionalPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.searchOpdProfessionalPayments
    // business logic not yet extracted for searchOpdProfessionalPayments — see eir::uir's module docs
    console.warn("searchOpdProfessionalPayments: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): every outcome of this action leads to /opd-doctor-payments-done; JSF navigates there only if the action body succeeds, which is not extracted yet, so no navigation is emitted (success path assumed, not proven; source: src/main/webapp/opd/pay_doctor.xhtml)
    this.submitting.set(false);
  }

  protected navigateBackToDoctorSelect(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.navigateBackToDoctorSelect
    // business logic not yet extracted for navigateBackToDoctorSelect — see eir::uir's module docs
    console.warn("navigateBackToDoctorSelect: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected calculateStaffPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.calculateStaffPayments
    // business logic not yet extracted for calculateStaffPayments — see eir::uir's module docs
    console.warn("calculateStaffPayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleStaffPayments(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_in_place_not_proven:other_bean_written: workingTimeController.settleStaffPayments
    // business logic not yet extracted for settleStaffPayments — see eir::uir's module docs
    console.warn("settleStaffPayments: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_speciality_change(): void {
    if (this.form.controls['speciality'].invalid) {
      this.form.controls['speciality'].markAsTouched();
      return;
    }
    this.bookingControllerApi.listnerStaffListForRowSelect().subscribe({
      next: () => {
        this.reload_scStaff();
      },
      error: (error: unknown) => {
        console.error('listnerStaffListForRowSelect', error);
      },
    });
  }

  private reload_scStaff(): void {
  }
}

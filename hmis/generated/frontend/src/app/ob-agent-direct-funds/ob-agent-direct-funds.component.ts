import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';
import { OnlineBookingAgentControllerPaidToHospitalDirectFundBillView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-ob-agent-direct-funds',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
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
      <!-- TODO(ui_text): define_inserted_in_range_not_carried:content -->
      <button type="button" (click)="settleDirectFundBill()" [disabled]="submitting()">Settle</button>
      <button type="button" (click)="clearPreviousValues()" [disabled]="submitting()">New Bill</button>
      <label>Institution</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institutionForBookings" formControlName="institutionForBookings">
        <option [ngValue]="null">Select Institution</option>
        @for (item of institutionForOnlineBookingManegementOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionForBookings not reproduced: class, filter -->
      <label>Agency</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="agentForBookings" formControlName="agentForBookings" (change)="ajax_agentForBookings_valueChange()">
        @for (item of allAgentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to agentForBookings not reproduced: filter -->
      <label>Payment</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paidToHospitalPaymentMethod" formControlName="paidToHospitalPaymentMethod">
        <option [ngValue]="null">Payment Method</option>
        @for (item of paymentMethodsforAgencyManagementOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paidToHospitalPaymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <label>Description</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <textarea id="comments" formControlName="comments" class="w-100"></textarea>
      <button type="button" (click)="clearPreviousValues()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to institutionForBookings: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=change process=&#64;this update=paymentDetails) bound to paidToHospitalPaymentMethod: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ObAgentDirectFundsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForOnlineBookingManegementOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly allAgentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsforAgencyManagementOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    institutionForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    agentForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidToHospitalPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    comments: [''],
  });


  protected enumController: { paymentMethodsforAgencyManagement: Record<string, string>[] } = { paymentMethodsforAgencyManagement: [] };

  protected onlineBookingAgentController: { paidToHospitalPaymentMethod: PaymentMethod | null; paidToHospitalDirectFundBill: OnlineBookingAgentControllerPaidToHospitalDirectFundBillView | null } = { paidToHospitalPaymentMethod: null, paidToHospitalDirectFundBill: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/online_booking_agent_management/OB_agent_direct_funds.xhtml@8527)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.onlineBookingAgentControllerApi.getPaidToHospitalPaymentMethod().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalPaymentMethod = value;  },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsforAgencyManagement().subscribe({
      next: (value) => { this.enumController.paymentMethodsforAgencyManagement = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsforAgencyManagement', error); },
    });
    this.onlineBookingAgentControllerApi.getPaidToHospitalDirectFundBill().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalDirectFundBill = value;  },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalDirectFundBill', error); },
    });
    this.enumControllerApi.getPaymentMethodsforAgencyManagement().subscribe({
      next: (value) => { this.paymentMethodsforAgencyManagementOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsforAgencyManagement items', error); },
    });
  }

  protected settleDirectFundBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.settleDirectFundBill
    // business logic not yet extracted for settleDirectFundBill — see eir::uir's module docs
    console.warn("settleDirectFundBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected clearPreviousValues(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.clearPreviousValues
    // business logic not yet extracted for clearPreviousValues — see eir::uir's module docs
    console.warn("clearPreviousValues: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_agentForBookings_valueChange(): void {
    if (this.form.controls['agentForBookings'].invalid) {
      this.form.controls['agentForBookings'].markAsTouched();
      return;
    }
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';
import { OnlineBookingAgentControllerAnalyticDtoView } from '../api/models';

@Component({
  selector: 'app-online-booking-agency-analytics',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="genarateAnalyticsDto()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="agentForBookings" formControlName="agentForBookings">
        @for (item of allAgentsOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
        <option [ngValue]="null">Select A Agent</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to agentForBookings not reproduced: filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institutionForBookings" formControlName="institutionForBookings" (change)="ajax_institutionForBookings_change()">
        <option [ngValue]="null">All Institution</option>
        @for (item of institutionForOnlineBookingManegementOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionForBookings not reproduced: class, filter -->
      <span>{{ displayValues.totalBookings }}</span>
      <span>{{ displayValues.completedBookings }}</span>
      <span>{{ displayValues.totalEarningForOnlineBooking }}</span>
      <span>{{ displayValues.totalAgencyDeposits }}</span>
      <!-- TODO(widget): output bound to onlineBookingAgentController.agentForBookings.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to onlineBookingAgentController.agentForBookings.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to onlineBookingAgentController.agentForBookings.phone not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to onlineBookingAgentController.agentForBookings.email not emitted: endpoint_not_available -->
      <span>{{ onlineBookingAgentController.analyticDto?.lastPaidToHospitalDate }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.totalBookings }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.hospitalCancelBookings }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.agentCancelBookings }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.bookingsCancelByagentThroughHospital }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.activeBookings }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.completedBookings }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.absentPatientBookings }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.totalEarningForOnlineBooking }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.remainAmountNeedForHospitalCancelAndRepaidBills }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.activeBookingEarning }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.totalEarningForOnlineBooking }}</span>
      <span>{{ onlineBookingAgentController.analyticDto?.absentBookingPaymentTotal }}</span>
    </form>
  `,
})
export class OnlineBookingAgencyAnalyticsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly allAgentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForOnlineBookingManegementOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalBookings: number; completedBookings: number; totalEarningForOnlineBooking: number; totalAgencyDeposits: number } = { totalBookings: 0, completedBookings: 0, totalEarningForOnlineBooking: 0, totalAgencyDeposits: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    agentForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institutionForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected onlineBookingAgentController: { fromDate: string | null; toDate: string | null; analyticDto: OnlineBookingAgentControllerAnalyticDtoView | null } = { fromDate: null, toDate: null, analyticDto: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.onlineBookingAgentControllerApi.getFromDate().subscribe({
      next: (value) => { this.onlineBookingAgentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('onlineBookingAgentController.fromDate', error); },
    });
    this.onlineBookingAgentControllerApi.getToDate().subscribe({
      next: (value) => { this.onlineBookingAgentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('onlineBookingAgentController.toDate', error); },
    });
    this.onlineBookingAgentControllerApi.getAnalyticDto().subscribe({
      next: (value) => { this.onlineBookingAgentController.analyticDto = value;  },
      error: (error: unknown) => { console.error('onlineBookingAgentController.analyticDto', error); },
    });
  }

  protected genarateAnalyticsDto(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.genarateAnalyticsDto
    // business logic not yet extracted for genarateAnalyticsDto — see eir::uir's module docs
    console.warn("genarateAnalyticsDto: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institutionForBookings_change(): void {
    if (this.form.controls['institutionForBookings'].invalid) {
      this.form.controls['institutionForBookings'].markAsTouched();
      return;
    }
  }
}

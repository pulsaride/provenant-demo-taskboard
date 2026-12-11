import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConversationContext } from '../api/conversation';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';
import { OnlineBookingStatus } from '../api/models';

@Component({
  selector: 'app-view-all-online-bookings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fetchAllOnlineBookings()" data-legacy-body>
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
        <option [ngValue]="null">Select Institution</option>
        @for (item of institutionForOnlineBookingManegementOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionForBookings not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="onlineBookingStatus" formControlName="onlineBookingStatus" (change)="ajax_onlineBookingStatus_change()">
        <option [ngValue]="null">All</option>
        @for (item of onlineBookingStatusListOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to onlineBookingStatus not reproduced: class, filter -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paidStatus" formControlName="paidStatus">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paidStatus not reproduced: class, filter -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to onlineBookingAgentController.onlineBookingList not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <button type="button" routerLink="/ob-agent-paid-bill-reprint" [queryParams]="conversation.carried()">ob-agent-paid-bill-reprint</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to paidStatus: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;onlineBookingAgentController.onRowSelect()&#125; process=&#64;this) bound to onlineBookingAgentController.onlineBookingList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;onlineBookingAgentController.onRowUnselect()&#125; process=&#64;this) bound to onlineBookingAgentController.onlineBookingList: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ViewAllOnlineBookingsComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly allAgentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForOnlineBookingManegementOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly onlineBookingStatusListOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    agentForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institutionForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    onlineBookingStatus: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidStatus: [false],
  });


  protected onlineBookingAgentController: { fromDate: string | null; toDate: string | null; onlineBookingStatus: OnlineBookingStatus | null; onlineBookingStatusList: Record<string, string>[]; paidStatus: boolean | null } = { fromDate: null, toDate: null, onlineBookingStatus: null, onlineBookingStatusList: [], paidStatus: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewBillSession(path): argument binding unproven, no call emitted (source: src/main/webapp/online_booking_agent_management/view_all_online_bookings.xhtml)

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
    this.onlineBookingAgentControllerApi.getOnlineBookingStatus().subscribe({
      next: (value) => { this.onlineBookingAgentController.onlineBookingStatus = value;  },
      error: (error: unknown) => { console.error('onlineBookingAgentController.onlineBookingStatus', error); },
    });
    this.onlineBookingAgentControllerApi.getOnlineBookingStatusList().subscribe({
      next: (value) => { this.onlineBookingAgentController.onlineBookingStatusList = value;  },
      error: (error: unknown) => { console.error('onlineBookingAgentController.onlineBookingStatusList', error); },
    });
    this.onlineBookingAgentControllerApi.getPaidStatus().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidStatus = value; /* TODO(read): scalar_control_not_proven: onlineBookingAgentController.paidStatus */ },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidStatus', error); },
    });
    this.onlineBookingAgentControllerApi.getOnlineBookingStatusList().subscribe({
      next: (value) => { this.onlineBookingStatusListOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.onlineBookingStatusList items', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected fetchAllOnlineBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: onlineBookingAgentController.fetchAllOnlineBookings
    // business logic not yet extracted for fetchAllOnlineBookings — see eir::uir's module docs
    console.warn("fetchAllOnlineBookings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_institutionForBookings_change(): void {
    if (this.form.controls['institutionForBookings'].invalid) {
      this.form.controls['institutionForBookings'].markAsTouched();
      return;
    }
  }

  protected ajax_onlineBookingStatus_change(): void {
    if (this.form.controls['onlineBookingStatus'].invalid) {
      this.form.controls['onlineBookingStatus'].markAsTouched();
      return;
    }
  }
}

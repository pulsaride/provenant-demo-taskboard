import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { EnumControllerApi } from '../api/enum-controller.api';
import { SearchControllerApi } from '../api/search-controller.api';
import { WebUserControllerApi } from '../api/web-user-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-income',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="generateChannelIncome()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <!-- TODO(ui_text): layout_attributes_unsupported:class -->
        <div class="row">
          <div class="col-md-12">
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(widget): p:selectBooleanButton bound to filterChannelBillsByBilledDate not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
            <div class="form-group"><span class="fa ml-5"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Billed From</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="fromDate" type="text" formControlName="fromDate" />
            <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Billed To</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="toDate" type="text" formControlName="toDate" />
            <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
            <!-- TODO(widget): p:selectBooleanButton bound to filterChannelBillsByAppointmentDate not emitted: widget_attributes_unsupported (offIcon, onIcon) -->
            <div class="form-group"><span class="fa ml-5"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Appointment From</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="appointmentFromDate" type="text" formControlName="appointmentFromDate" />
            <!-- TODO(widget-attributes): attributes bound to appointmentFromDate not reproduced: inputStyleClass, pattern -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Appointment To</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="appointmentToDate" type="text" formControlName="appointmentToDate" />
            <!-- TODO(widget-attributes): attributes bound to appointmentToDate not reproduced: inputStyleClass, navigator, pattern -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Institution</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="institution" formControlName="institution">
              <option [ngValue]="null">All Institutions</option>
              @for (item of companiesOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, filter -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Department</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="department" formControlName="department">
              <option [ngValue]="null">All Departments</option>
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to department not reproduced: class, filter -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Speciality</label></div>
            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:force_selection_absent -->
            <div class="form-group"><span class="fa mr-2"></span><!-- TODO(ui_text): label_for_not_carried:label_naming_container_unknown --><label class="mx-3">Doctor</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="staff" formControlName="staff">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
            <!-- TODO(widget-attributes): attributes bound to staff not reproduced: filter, filterMatchMode -->
            <div class="form-group"><label class="mx-3">User</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="webUser" formControlName="webUser">
              <option [ngValue]="null">Select a user</option>
              @for (item of itemsOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to webUser not reproduced: class, filter -->
            <div class="form-group"><label class="mx-3">Booking Type</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="bookingType" formControlName="bookingType">
              <option value="All Bills">All Bills</option>
              <option value="Online Bookings">Online Bookings</option>
              <option value="System Bookings">System Bookings (With Agent Bookings)</option>
              <option value="Agent Bookings">Agent Bookings</option>
            </select>
            <!-- TODO(widget-attributes): attributes bound to bookingType not reproduced: class -->
            <div class="form-group"><label class="mx-3">Payment Method</label></div>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="paymentMethod" formControlName="paymentMethod">
              <option [ngValue]="null">Select a Payment Method</option>
              @for (item of paymentMethodsForChannelSettlingOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
            <div class="d-flex align-items-center my-2">
              <button type="submit" [disabled]="submitting()">Process</button>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelIncomeReportAsPdf not emitted: widget_not_proven -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(widget): p:fileDownload bound to channelIncomeReportAsExcel not emitted: widget_not_proven -->
            </div>
          </div>
        </div>
        <!-- TODO(ui_text): remote_command_not_carried -->
      <!-- TODO(widget): p:dataTable bound to searchController.bundle.reportTemplateRows not emitted: table_attributes_unsupported (column:class, column:headerText, column:rendered, column:sortBy, onRowClick, selection, selectionMode) -->
      }
      <button type="button" routerLink="/channel-income-bill-print" [queryParams]="conversation.carried()">channel-income-bill-print</button>
      <!-- TODO(p:ajax event=change update=filterPanel) bound to searchController.filterChannelBillsByBilledDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change update=filterPanel) bound to searchController.filterChannelBillsByAppointmentDate: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event=itemSelect update=scStaff) bound to searchController.speciality: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelIncomeComponent implements OnInit, OnDestroy {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly itemsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsForChannelSettlingOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    appointmentFromDate: [null as string | null],
    appointmentToDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    staff: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    webUser: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    bookingType: [''],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodsForChannelSettling: Record<string, string>[] } = { paymentMethodsForChannelSettling: [] };

  protected searchController: { filterChannelBillsByBilledDate: boolean | null; fromDate: string | null; toDate: string | null; filterChannelBillsByAppointmentDate: boolean | null; appointmentFromDate: string | null; appointmentToDate: string | null; bookingType: string | null; paymentMethod: PaymentMethod | null } = { filterChannelBillsByBilledDate: null, fromDate: null, toDate: null, filterChannelBillsByAppointmentDate: null, appointmentFromDate: null, appointmentToDate: null, bookingType: null, paymentMethod: null };

  protected webUserController: { items: Record<string, string>[] } = { items: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly searchControllerApi: SearchControllerApi,
    private readonly webUserControllerApi: WebUserControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewBillSession(other): argument binding unproven, no call emitted (source: src/main/webapp/channel/channel_income.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-income-xhtml');
    this.searchControllerApi.getFilterChannelBillsByBilledDate().subscribe({
      next: (value) => { this.searchController.filterChannelBillsByBilledDate = value; /* TODO(read): scalar_control_not_proven: searchController.filterChannelBillsByBilledDate */ },
      error: (error: unknown) => { console.error('searchController.filterChannelBillsByBilledDate', error); },
    });
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getFilterChannelBillsByAppointmentDate().subscribe({
      next: (value) => { this.searchController.filterChannelBillsByAppointmentDate = value; /* TODO(read): scalar_control_not_proven: searchController.filterChannelBillsByAppointmentDate */ },
      error: (error: unknown) => { console.error('searchController.filterChannelBillsByAppointmentDate', error); },
    });
    this.searchControllerApi.getAppointmentFromDate().subscribe({
      next: (value) => { this.searchController.appointmentFromDate = value; if (value != null) { this.form.patchValue({ appointmentFromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.appointmentFromDate', error); },
    });
    this.searchControllerApi.getAppointmentToDate().subscribe({
      next: (value) => { this.searchController.appointmentToDate = value; if (value != null) { this.form.patchValue({ appointmentToDate: value }); } },
      error: (error: unknown) => { console.error('searchController.appointmentToDate', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.webUserController.items = value;  },
      error: (error: unknown) => { console.error('webUserController.items', error); },
    });
    this.searchControllerApi.getBookingType().subscribe({
      next: (value) => { this.searchController.bookingType = value; if (value != null) { this.form.patchValue({ bookingType: value }); } },
      error: (error: unknown) => { console.error('searchController.bookingType', error); },
    });
    this.searchControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.searchController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('searchController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettling().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettling = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettling', error); },
    });
    this.webUserControllerApi.getItems().subscribe({
      next: (value) => { this.itemsOptions.set(value as unknown as ReadonlyArray<{ label: string; value: string }>); },
      error: (error: unknown) => { console.error('webUserController.items items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettling().subscribe({
      next: (value) => { this.paymentMethodsForChannelSettlingOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettling items', error); },
    });
  }

  ngOnDestroy(): void {
    this.conversation.endView();
  }

  protected generateChannelIncome(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: searchController.generateChannelIncome
    // business logic not yet extracted for generateChannelIncome — see eir::uir's module docs
    console.warn("generateChannelIncome: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

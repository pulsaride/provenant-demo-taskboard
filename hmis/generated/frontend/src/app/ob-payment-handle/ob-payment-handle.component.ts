import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';
import { OnlineBookingAgentControllerPaidToHospitalBillView, OnlineBookingAgentControllerPaidToHospitalListView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-ob-payment-handle',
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
      <select id="institutionForBookings" formControlName="institutionForBookings">
        <option [ngValue]="null">Select Institution</option>
        @for (item of institutionForOnlineBookingManegementOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institutionForBookings not reproduced: class, filter -->
      <button type="button" (click)="fetchOnlineBookingsForManagement()" [disabled]="submitting()">Process </button>
      <button type="button" (click)="createTotalAmountToPay()" [disabled]="submitting()">Settle Payment</button>
      <button type="button" (click)="markCompletePaidToHospitalOnlineBookings()" [disabled]="submitting()">Mark Complete</button>
      <dialog id="dlg_payementSettle">
        <span>{{ displayValues.paidToHospitalTotal }}</span>
        <button type="button" (click)="createPaymentForHospital()" [disabled]="submitting()">Settle</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <select id="paidToHospitalPaymentMethod" formControlName="paidToHospitalPaymentMethod" (change)="ajax_paidToHospitalPaymentMethod_change()">
          @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
            <option [ngValue]="item.value">{{ item.label }}</option>
          }
        </select>
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="netTotal" type="text" formControlName="netTotal" (keyup)="ajax_netTotal_keyup()" />
        <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: onfocus -->
        <!-- TODO(ui_text): label_not_extracted -->
        <input id="comments" type="text" formControlName="comments" placeholder="Enter a Comment" />
        <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to onlineBookingAgentController.paidToHospitalList not emitted: table_attributes_unsupported (column:headerText, selection) -->
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to onlineBookingAgentController.onlineBookingList not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection, selectionMode) -->
      <!-- TODO(p:ajax event= process=lstSelect update=gpDetail onlineBookingsToPay) bound to agentForBookings: ajax_update_target_unresolved:gpDetail -->
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to institutionForBookings: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=ui-button-success event=action oncomplete=PF(&#39;payementSettle&#39;).show() process=&#64;this onlineBookings cmbPs update=dialogContentForPayment onlineBookingsToPay cmbPs cashValue totalToPay txtNetTotal) bound to onlineBookingAgentController.createTotalAmountToPay: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=close update=onlineBookings) bound to offset:8231: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click update=onlineBookings) bound to offset:9191: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=ui-button-success event=action update=onlineBookings printPaidBill) bound to onlineBookingAgentController.createPaymentForHospital: ajax_attribute_unsupported:class -->
      <!-- TODO(p:ajax event=change listener=#&#123;onlineBookingAgentController.setTotalForPaymentMethodData()&#125; process=cmbPs update=gpPaymentDetails) bound to paidToHospitalPaymentMethod: ajax_update_target_static:gpPaymentDetails -->
      <!-- TODO(p:ajax event=keyup listener=#&#123;onlineBookingAgentController.setTotalForPaymentMethodData()&#125; process=&#64;this update=gpPaymentDetails) bound to netTotal: ajax_update_target_static:gpPaymentDetails -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;onlineBookingAgentController.onRowSelect()&#125; process=&#64;this) bound to onlineBookingAgentController.onlineBookingList: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect listener=#&#123;onlineBookingAgentController.onRowUnselect()&#125; process=&#64;this) bound to onlineBookingAgentController.onlineBookingList: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ObPaymentHandleComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly allAgentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForOnlineBookingManegementOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { paidToHospitalTotal: number } = { paidToHospitalTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    agentForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institutionForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paidToHospitalPaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
    comments: [''],
  });


  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  protected onlineBookingAgentController: { fromDate: string | null; toDate: string | null; paidToHospitalTotal: number | null; paidToHospitalPaymentMethod: PaymentMethod | null; paidToHospitalBill: OnlineBookingAgentControllerPaidToHospitalBillView | null; paidToHospitalList: OnlineBookingAgentControllerPaidToHospitalListView[] } = { fromDate: null, toDate: null, paidToHospitalTotal: null, paidToHospitalPaymentMethod: null, paidToHospitalBill: null, paidToHospitalList: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly onlineBookingAgentControllerApi: OnlineBookingAgentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.onlineBookingAgentControllerApi.getFromDate().subscribe({
      next: (value) => { this.onlineBookingAgentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.fromDate', error); },
    });
    this.onlineBookingAgentControllerApi.getToDate().subscribe({
      next: (value) => { this.onlineBookingAgentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.toDate', error); },
    });
    this.onlineBookingAgentControllerApi.getPaidToHospitalTotal().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalTotal', error); },
    });
    this.onlineBookingAgentControllerApi.getPaidToHospitalPaymentMethod().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalPaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalPaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.onlineBookingAgentControllerApi.getPaidToHospitalBill().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalBill = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalBill', error); },
    });
    this.onlineBookingAgentControllerApi.getPaidToHospitalList().subscribe({
      next: (value) => { this.onlineBookingAgentController.paidToHospitalList = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('onlineBookingAgentController.paidToHospitalList', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('paidToHospitalPaymentMethod', this.paymentMethodsWithoutCreditOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected fetchOnlineBookingsForManagement(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.fetchOnlineBookingsForManagement
    // business logic not yet extracted for fetchOnlineBookingsForManagement — see eir::uir's module docs
    console.warn("fetchOnlineBookingsForManagement: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createTotalAmountToPay(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): return_type_unsupported: onlineBookingAgentController.createTotalAmountToPay
    // business logic not yet extracted for createTotalAmountToPay — see eir::uir's module docs
    console.warn("createTotalAmountToPay: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected markCompletePaidToHospitalOnlineBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.markCompletePaidToHospitalOnlineBookings
    // business logic not yet extracted for markCompletePaidToHospitalOnlineBookings — see eir::uir's module docs
    console.warn("markCompletePaidToHospitalOnlineBookings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createPaymentForHospital(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.createPaymentForHospital
    // business logic not yet extracted for createPaymentForHospital — see eir::uir's module docs
    console.warn("createPaymentForHospital: business logic not yet extracted — see eir::uir's module docs");
    // TODO(nav): outcome null -> no navigation, the page is shown again (source: src/main/webapp/online_booking_agent_management/OB_payment_handle.xhtml)
    // TODO(nav): outcome "OB_agent_paid_bill_reprint?faces-redirect=true" -> /ob-agent-paid-bill-reprint; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/online_booking_agent_management/OB_payment_handle.xhtml)
    this.submitting.set(false);
  }

  protected ajax_paidToHospitalPaymentMethod_change(): void {
    if (this.form.controls['paidToHospitalPaymentMethod'].invalid) {
      this.form.controls['paidToHospitalPaymentMethod'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for onlineBookingAgentController.setTotalForPaymentMethodData
  }

  protected ajax_netTotal_keyup(): void {
    if (this.form.controls['netTotal'].invalid) {
      this.form.controls['netTotal'].markAsTouched();
      return;
    }
    // TODO(call): endpoint_not_available for onlineBookingAgentController.setTotalForPaymentMethodData
  }

  protected show_payementSettle(): void {
    (document.getElementById('dlg_payementSettle') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_payementSettle(): void {
    (document.getElementById('dlg_payementSettle') as HTMLDialogElement | null)?.close();
  }
}

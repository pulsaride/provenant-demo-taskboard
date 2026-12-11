import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OnlineBookingAgentControllerApi } from '../api/online-booking-agent-controller.api';

@Component({
  selector: 'app-ob-payment-bill-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="fetchAgentPaidToHospitalBills()" data-legacy-body>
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
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="billStatus" formControlName="billStatus" (change)="ajax_billStatus_change()">
        <option value="ALL">All Bills</option>
        <option value="Completed">Completed Bills</option>
        <option value="Cancelled">Cancelled Bills</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to billStatus not reproduced: class, filter -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <dialog id="dlg_viewObs">
        <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to onlineBookingAgentController.onlineBookingList not emitted: table_attributes_unsupported (column:headerText) -->
        <button type="button" (click)="hide_viewObs()">&times;</button>
      </dialog>
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:draggable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:dynamic -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:resizable -->
      <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
      <!-- TODO(widget): p:dataTable bound to onlineBookingAgentController.agentPaidToHospitalBills not emitted: table_attributes_unsupported (selection, selectionMode) -->
      <button type="button" routerLink="/ob-agent-paid-bill-reprint">ob-agent-paid-bill-reprint</button>
      <!-- TODO(p:ajax event=itemSelect process=&#64;this) bound to institutionForBookings: ajax_event_unsupported:itemSelect -->
      <!-- TODO(p:commandButton class=mx-1 event=action oncomplete=PF(&#39;viewObs&#39;).show() process=&#64;this) bound to offset:15351: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ObPaymentBillSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly allAgentsOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly institutionForOnlineBookingManegementOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    agentForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institutionForBookings: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billStatus: [''],
  });


  protected onlineBookingAgentController: { fromDate: string | null; toDate: string | null; billStatus: string | null } = { fromDate: null, toDate: null, billStatus: null };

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
    this.onlineBookingAgentControllerApi.getBillStatus().subscribe({
      next: (value) => { this.onlineBookingAgentController.billStatus = value; if (value != null) { this.form.patchValue({ billStatus: value }); } },
      error: (error: unknown) => { console.error('onlineBookingAgentController.billStatus', error); },
    });
  }

  protected fetchAgentPaidToHospitalBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: onlineBookingAgentController.fetchAgentPaidToHospitalBills
    // business logic not yet extracted for fetchAgentPaidToHospitalBills — see eir::uir's module docs
    console.warn("fetchAgentPaidToHospitalBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected ajax_billStatus_change(): void {
    if (this.form.controls['billStatus'].invalid) {
      this.form.controls['billStatus'].markAsTouched();
      return;
    }
  }

  protected show_viewObs(): void {
    (document.getElementById('dlg_viewObs') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_viewObs(): void {
    (document.getElementById('dlg_viewObs') as HTMLDialogElement | null)?.close();
  }
}

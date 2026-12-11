import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AreaControllerApi } from '../api/area-controller.api';
import { BillControllerApi } from '../api/bill-controller.api';
import { BookingControllerApi } from '../api/booking-controller.api';
import { ChannelBillControllerApi } from '../api/channel-bill-controller.api';
import { ChannelSearchControllerApi } from '../api/channel-search-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { BookingControllerSelectedServiceSessionView, ChannelBillControllerInstitutionView, ChannelBillControllerNewPatientView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channelling',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
      <!-- TODO(ui_text): head_not_carried:title -->
      <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
      <div class="ui-panel alignTop">
        <div class="ui-panel-titlebar"><span class="ui-panel-title">Specialities</span></div>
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
      <div class="ui-panel alignTop">
        <div class="ui-panel-titlebar"><span class="ui-panel-title"><!-- TODO(ui_text): layout_id_not_carried --></span></div>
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
      <div class="ui-panel alignTop" style="min-height: 300px;  padding: 2px; margin: auto;position:relative ;">
        <div class="ui-panel-titlebar"><span class="ui-panel-title">Sessions</span></div>
        <div class="ui-panel-content">
      <!-- TODO(widget): p:dataTable bound to bookingController.serviceSessions not emitted: table_attributes_unsupported (ajax, column:rendered, selection, selectionMode) -->
        </div>
      </div>
      <!-- TODO(widget): p:dataTable bound to bookingController.billSessions not emitted: table_attributes_unsupported (ajax, selection, selectionMode) -->
      <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
      <div class="ui-panel" style="min-width: 500px; max-width: 500px; min-height:400px;max-height: 400px;">
        <!-- TODO(ui_text): layout_id_not_carried -->
        <div class="ui-panel-titlebar">
          <span class="ui-panel-title">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <label>Amount</label>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <span>{{ displayValues.totalFfee }}</span>
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <span>{{ displayValues.totalFee }}</span>
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="paymentMethod" formControlName="paymentMethod">
              <!-- TODO(options): not emitted: item_attributes_unsupported -->
            </select>
          </span>
        </div>
        <div class="ui-panel-content">
          <!-- TODO(ui_text): static_text_not_carried:inside_component -->
          <label>Title</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="title" formControlName="title">
            @for (item of titleOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <label>Name</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="name" type="text" formControlName="name" />
          <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
          <label>Phone</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="phone" type="text" formControlName="phone" />
          <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete, maxlength -->
          <label>Sex</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <select id="sex" formControlName="sex">
            <option [ngValue]="null">Select Sex</option>
            @for (item of sexOptions(); track $index) {
              <option [ngValue]="item.value">{{ item.label }}</option>
            }
          </select>
          <label>Area</label>
          <!-- TODO(ui_text): label_not_extracted -->
          <input id="area" type="text" autocomplete="off" [value]="label_area()" (input)="suggest_area($any($event.target).value)" (blur)="blur_area()" />
      <ul role="listbox" [hidden]="suggestions_area().length === 0">@for (suggestion of suggestions_area(); track suggestion['value']) {<li role="option" (mousedown)="pick_area(suggestion)">{{ suggestion['label'] }}</li>}</ul>
          <!-- TODO(widget-attributes): attributes bound to area not reproduced: widgetVar -->
          <!-- TODO(widget): p:autoComplete bound to searchPatient not emitted: entity_converter_not_proven:source_shape -->
          <span>{{ displayValues.nameWithTitle }}</span>
          <span>{{ displayValues.phone }}</span>
          <span>{{ displayValues.sex }}</span>
          <table style="min-width: 100%;">
            <tbody>
              <tr>
                <td>
                  <!-- TODO(ui_text): command_attribute_not_carried:oncomplete -->
                  <button type="button" (click)="addOnCall()" [disabled]="submitting()">Add </button>
                </td>
                <td>
                  <button type="button" (click)="makeNull()" [disabled]="submitting()">New Booking</button>
                </td>
              </tr>
            </tbody>
          </table>
          <dialog id="dlg_dlgAdd">
            <header>Booked</header>
            <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <div><!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
            <div><!-- TODO(ui_text): conditional_rendering:content_not_static --></div>
            <button type="button" (click)="hide_dlgAdd()">&times;</button>
          </dialog>
          <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:height -->
          <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:id -->
          <!-- TODO(p:dialog) bound to p:dialog: dialog_attribute_noted:width -->
        </div>
      </div>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.bookingId }}</span>
      <!-- TODO(widget): ui:repeat bound to bookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <span>{{ displayValues.paymentMethod }}</span>
      <span>{{ displayValues.name }}</span>
      <span>{{ displayValues.agentRefNo }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.createdAt }}</span>
      <span>{{ displayValues.nameWithTitle }}</span>
      <span>{{ displayValues.sessionDate }}</span>
      <span>{{ displayValues.sessionTime }}</span>
      <button type="button" (click)="cancelCashFlowBill()" [disabled]="submitting()">Cancel</button>
      <button type="button" (click)="cancelCreditPaidBill()" [disabled]="submitting()">Cancel</button>
      <span>{{ displayValues.refundableTotal }}</span>
      <!-- TODO(widget): p:dataTable bound to channelBillController.billSession.bill.billFeesWIthoutZeroValue not emitted: endpoint_not_available -->
      <button type="button" (click)="refundCashFlowBill()" [disabled]="submitting()">Refund</button>
      <button type="button" (click)="refundCreditPaidBill()" [disabled]="submitting()">Refund</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="settlePaymentMethod" formControlName="settlePaymentMethod">
        @for (item of paymentMethodsForChannelSettleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="settleInstitution" type="text" formControlName="settleInstitution" />
      <!-- TODO(widget-attributes): attributes bound to settleInstitution not reproduced: autocomplete_columns_not_carried -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="settleAgentRefNo" type="text" formControlName="settleAgentRefNo" />
      <!-- TODO(widget-attributes): attributes bound to settleAgentRefNo not reproduced: autocomplete -->
      <span>{{ displayValues.ballance }}</span>
      <button type="button" (click)="settleCredit()" [disabled]="submitting()">Settle Credit</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="title" formControlName="title">
        @for (item of titleOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="name" type="text" formControlName="name" />
      <!-- TODO(widget-attributes): attributes bound to name not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="phone" type="text" formControlName="phone" />
      <!-- TODO(widget-attributes): attributes bound to phone not reproduced: autocomplete -->
      <!-- TODO(widget): ui:repeat bound to bookingController.selectedBillSession.bill.billItems not emitted: endpoint_not_available -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="absent" type="checkbox" formControlName="absent" />
      <button type="button" (click)="updateSerial()" [disabled]="submitting()">Update Serial</button>
      <button type="button" (click)="updatePatient()" [disabled]="submitting()">Update Patient</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="date" type="text" formControlName="date" />
      <!-- TODO(widget-attributes): attributes bound to date not reproduced: pattern -->
      <!-- TODO(widget): p:dataTable bound to channelSearchController.billSessions not emitted: table_attributes_unsupported (filteredValue) -->
      <!-- TODO(p:ajax event=change process=&#64;this update=scStaff) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click process=&#64;this update=scStaff) bound to bookingController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=click process=&#64;this update=tblSessionsOfSelectedConsultant) bound to bookingController.staff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowSelect listener=#&#123;bookingController.fillBillSessions&#125; process=&#64;this tblSessionsOfSelectedConsultant update=:#&#123;p:resolveFirstComponentWithId(&#39;tblBookingsOfSelectedSession&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblSessionTotal&#39;,view).clientId&#125;) bound to bookingController.serviceSessions: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=tabChange listener=#&#123;channelBillController.onTabChange&#125; process=&#64;this) bound to offset:8421: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action oncomplete=PF(&#39;dlgAdd&#39;).show(); process=&#64;form update=gpThisBookingDetails) bound to channelBillController.addOnCall: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannellingComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly titleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly sexOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly paymentMethodsForChannelSettleOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalFfee: number; totalFee: number; nameWithTitle: string; phone: string; sex: unknown; bookingId: string; paymentMethod: unknown; name: string; agentRefNo: string; createdAt: string; sessionDate: string; sessionTime: string; refundableTotal: number; ballance: number } = { totalFfee: 0, totalFee: 0, nameWithTitle: '', phone: '', sex: null, bookingId: '', paymentMethod: null, name: '', agentRefNo: '', createdAt: '', sessionDate: '', sessionTime: '', refundableTotal: 0, ballance: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    title: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    name: [''],
    phone: [''],
    sex: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    area: [''],
    settlePaymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    settleInstitution: [''],
    settleAgentRefNo: [''],
    absent: [false],
    date: [null as string | null],
  });


  protected billController: { sex: Record<string, string>[] } = { sex: [] };

  protected bookingController: { selectedServiceSession: BookingControllerSelectedServiceSessionView | null } = { selectedServiceSession: null };

  protected channelBillController: { paymentMethod: PaymentMethod | null; newPatient: ChannelBillControllerNewPatientView | null; refundableTotal: number | null; settlePaymentMethod: PaymentMethod | null; settleAgentRefNo: string | null; institution: ChannelBillControllerInstitutionView | null } = { paymentMethod: null, newPatient: null, refundableTotal: null, settlePaymentMethod: null, settleAgentRefNo: null, institution: null };

  protected channelSearchController: { date: string | null } = { date: null };

  protected enumController: { paymentMethodsForChannelSettle: Record<string, string>[] } = { paymentMethodsForChannelSettle: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly areaControllerApi: AreaControllerApi,
    private readonly billControllerApi: BillControllerApi,
    private readonly bookingControllerApi: BookingControllerApi,
    private readonly channelBillControllerApi: ChannelBillControllerApi,
    private readonly channelSearchControllerApi: ChannelSearchControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channelling.xhtml@13414)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bookingControllerApi.getSelectedServiceSession().subscribe({
      next: (value) => { this.bookingController.selectedServiceSession = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('bookingController.selectedServiceSession', error); },
    });
    this.channelBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.channelBillController.paymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.paymentMethod', error); },
    });
    this.channelBillControllerApi.getNewPatient().subscribe({
      next: (value) => { this.channelBillController.newPatient = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.newPatient', error); },
    });
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.billController.sex = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex', error); },
    });
    this.channelBillControllerApi.getRefundableTotal().subscribe({
      next: (value) => { this.channelBillController.refundableTotal = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.refundableTotal', error); },
    });
    this.channelBillControllerApi.getSettlePaymentMethod().subscribe({
      next: (value) => { this.channelBillController.settlePaymentMethod = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.settlePaymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettle().subscribe({
      next: (value) => { this.enumController.paymentMethodsForChannelSettle = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettle', error); },
    });
    this.channelBillControllerApi.getSettleAgentRefNo().subscribe({
      next: (value) => { this.channelBillController.settleAgentRefNo = value; if (value != null) { this.form.patchValue({ settleAgentRefNo: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.settleAgentRefNo', error); },
    });
    this.channelBillControllerApi.getInstitution().subscribe({
      next: (value) => { this.channelBillController.institution = value;  this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelBillController.institution', error); },
    });
    this.channelSearchControllerApi.getDate().subscribe({
      next: (value) => { this.channelSearchController.date = value; if (value != null) { this.form.patchValue({ date: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelSearchController.date', error); },
    });
    this.billControllerApi.getTitle$2().subscribe({
      next: (value) => { this.titleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.title~2 items', error); },
    });
    this.billControllerApi.getSex().subscribe({
      next: (value) => { this.sexOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('billController.sex items', error); },
    });
    this.enumControllerApi.getPaymentMethodsForChannelSettle().subscribe({
      next: (value) => { this.paymentMethodsForChannelSettleOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsForChannelSettle items', error); },
    });
  }

  /** A browser posts the first option for a value that matches none; the form stays pristine. */
  private defaultFirstOptions(): void {
    this.defaultFirstOption('title', this.titleOptions(), (item) => item.value);
    this.defaultFirstOption('settlePaymentMethod', this.paymentMethodsForChannelSettleOptions(), (item) => item.value);
  }

  private defaultFirstOption<T>(name: string, options: ReadonlyArray<T>, valueOf: (item: T) => unknown): void {
    const control = this.form.get(name);
    if (!control || options.length === 0) { return; }
    if (!options.some((item) => valueOf(item) === control.value)) {
      control.setValue(valueOf(options[0]), { emitEvent: false });
    }
  }

  protected addOnCall(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.addOnCall
    // business logic not yet extracted for addOnCall — see eir::uir's module docs
    console.warn("addOnCall: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelCashFlowBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.cancelCashFlowBill
    // business logic not yet extracted for cancelCashFlowBill — see eir::uir's module docs
    console.warn("cancelCashFlowBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected cancelCreditPaidBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.cancelCreditPaidBill
    // business logic not yet extracted for cancelCreditPaidBill — see eir::uir's module docs
    console.warn("cancelCreditPaidBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refundCashFlowBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.refundCashFlowBill
    // business logic not yet extracted for refundCashFlowBill — see eir::uir's module docs
    console.warn("refundCashFlowBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected refundCreditPaidBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: channelBillController.refundCreditPaidBill
    // business logic not yet extracted for refundCreditPaidBill — see eir::uir's module docs
    console.warn("refundCreditPaidBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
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

  protected updateSerial(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.updateSerial
    // business logic not yet extracted for updateSerial — see eir::uir's module docs
    console.warn("updateSerial: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected updatePatient(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: bookingController.updatePatient
    // business logic not yet extracted for updatePatient — see eir::uir's module docs
    console.warn("updatePatient: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected show_dlgAdd(): void {
    (document.getElementById('dlg_dlgAdd') as HTMLDialogElement | null)?.showModal();
  }

  protected hide_dlgAdd(): void {
    (document.getElementById('dlg_dlgAdd') as HTMLDialogElement | null)?.close();
  }

  protected readonly suggestions_area = signal<readonly Record<string, string>[]>([]);
  protected readonly label_area = signal<string>('');

  protected suggest_area(text: string): void {
    this.label_area.set(text);
    this.form.get('area')?.setValue('');
    if (text.length < 1) {
      this.suggestions_area.set([]);
      return;
    }
    this.areaControllerApi.getCompleteArea({ query: text }).subscribe({
      next: (list) => this.suggestions_area.set(list ?? []),
      error: (error: unknown) => console.error('completeArea', error),
    });
  }

  protected pick_area(suggestion: Record<string, string>): void {
    this.label_area.set(suggestion['label']);
    this.form.get('area')?.setValue(suggestion['value']);
    this.suggestions_area.set([]);
  }

  protected blur_area(): void {
    this.suggestions_area.set([]);
    /** forceSelection: a text no suggestion was chosen for is cleared. */
    if (this.form.get('area')?.value === '') {
      this.label_area.set('');
    }
  }
}

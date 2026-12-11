import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ChannelStaffPaymentBillControllerApi } from '../api/channel-staff-payment-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-payment-staff-bill',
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
      <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(widget): p:autoComplete bound to currentStaff not emitted: entity_converter_not_proven:source_shape -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="considerDate" type="checkbox" formControlName="considerDate" />
      <!-- TODO(widget-attributes): attributes bound to considerDate not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" [attr.disabled]="((channelStaffPaymentBillController.considerDate !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" [attr.disabled]="((channelStaffPaymentBillController.considerDate !== true)) ? '' : null" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:selectOneMenu bound to selectedServiceSession not emitted: converter_custom (converter) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <button type="button" (click)="calculateDueFees()" [disabled]="submitting()">Process</button>
      <button type="button" (click)="makenull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(widget): p:dataTable bound to channelStaffPaymentBillController.dueBillFees not emitted: table_attributes_unsupported (ajax, column:class, column:headerText, column:rendered, column:selectionBox, selection) -->
      <label>Total Due</label>
      <span>{{ displayValues.totalDue }}</span>
      <label>Paying This time</label>
      <span>{{ displayValues.absentPatientsWarning }}</span>
      <button type="button" (click)="settleBill()" [disabled]="submitting()">Pay Doctor</button>
      <button type="button" (click)="newPayment()" [disabled]="submitting()">New Payment</button>
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=scStaff) bound to channelStaffPaymentBillController.speciality: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=itemSelect listener=#&#123;channelStaffPaymentBillController.fillSessions&#125; process=scStaff update=lstSelect) bound to channelStaffPaymentBillController.currentStaff: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=change process=&#64;this update=fDate tDate) bound to considerDate: ajax_without_listener_updates_view -->
      <!-- TODO(f:ajax event=rowSelectCheckbox listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlAbsentWarning&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowUnselectCheckbox listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlAbsentWarning&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=toggleSelect listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlAbsentWarning&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowSelect listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlAbsentWarning&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowUnselect listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlAbsentWarning&#39;,view).clientId&#125;) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=blur listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;pnlAbsentWarning&#39;,view).clientId&#125;) bound to bf.payingAmount: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelPaymentStaffBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalDue: number; absentPatientsWarning: string } = { totalDue: 0, absentPatientsWarning: '' };
  protected readonly form = this.fb.nonNullable.group({
    considerDate: [false],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelStaffPaymentBillController: { considerDate: boolean | null; fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; totalDue: number | null } = { considerDate: null, fromDate: null, toDate: null, paymentMethod: null, totalDue: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly channelStaffPaymentBillControllerApi: ChannelStaffPaymentBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_staff_bill.xhtml@19632)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_staff_bill.xhtml@20165)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelStaffPaymentBillControllerApi.getConsiderDate().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.considerDate = value; /* TODO(read): scalar_control_not_proven: channelStaffPaymentBillController.considerDate */ this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.considerDate', error); },
    });
    this.channelStaffPaymentBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.fromDate', error); },
    });
    this.channelStaffPaymentBillControllerApi.getToDate().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } this.defaultFirstOptions(); },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.toDate', error); },
    });
    this.channelStaffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.paymentMethod = value;  this.defaultFirstOptions(); },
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

  protected calculateDueFees(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelStaffPaymentBillController.calculateDueFees
    // business logic not yet extracted for calculateDueFees — see eir::uir's module docs
    console.warn("calculateDueFees: business logic not yet extracted — see eir::uir's module docs");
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

  protected settleBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelStaffPaymentBillController.settleBill
    // business logic not yet extracted for settleBill — see eir::uir's module docs
    console.warn("settleBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected newPayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.channelStaffPaymentBillControllerApi.newPayment().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('newPayment', error);
        this.submitting.set(false);
      },
    });
  }
}

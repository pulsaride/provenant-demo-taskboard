import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Validators } from '@angular/forms';
import { ChannelStaffPaymentBillControllerApi } from '../api/channel-staff-payment-bill-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-channel-payment-agent-bill',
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
      <label>Agency Name</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <label>From Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label class="ml-2">Payment Method </label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Please select a Payment method</option>
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <button type="button" (click)="calculateDueFeesAgency()" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to channelStaffPaymentBillController.dueBillFees not emitted: table_attributes_unsupported (ajax, column:selectionBox, selection) -->
      <label>Total Due</label>
      <span>{{ displayValues.totalDue }}</span>
      <label>Paying This time </label>
      <button type="button" (click)="settleBillAgent()" [disabled]="submitting()">Pay</button>
      <button type="button" (click)="makenull()" [disabled]="submitting()">Clear</button>
      <!-- TODO(f:ajax event=rowSelectCheckbox listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;ins&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; tblFee) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=rowUnselectCheckbox listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;ins&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; tblFee) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
      <!-- TODO(f:ajax event=toggleSelect listener=#&#123;channelStaffPaymentBillController.performCalculations()&#125; process=tblFee update=:#&#123;p:resolveFirstComponentWithId(&#39;ins&#39;,view).clientId&#125;  :#&#123;p:resolveFirstComponentWithId(&#39;lblDue&#39;,view).clientId&#125; :#&#123;p:resolveFirstComponentWithId(&#39;lblPay&#39;,view).clientId&#125; tblFee) bound to channelStaffPaymentBillController.dueBillFees: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelPaymentAgentBillComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalDue: number } = { totalDue: 0 };
  protected readonly form = this.fb.nonNullable.group({
    institution: ['', [Validators.required]],
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelStaffPaymentBillController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; totalDue: number | null } = { fromDate: null, toDate: null, paymentMethod: null, totalDue: null };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly channelStaffPaymentBillControllerApi: ChannelStaffPaymentBillControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/channel/channel_payment_agent_bill.xhtml@7924)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.channelStaffPaymentBillControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.fromDate', error); },
    });
    this.channelStaffPaymentBillControllerApi.getToDate().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.toDate', error); },
    });
    this.channelStaffPaymentBillControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.channelStaffPaymentBillControllerApi.getTotalDue().subscribe({
      next: (value) => { this.channelStaffPaymentBillController.totalDue = value;  },
      error: (error: unknown) => { console.error('channelStaffPaymentBillController.totalDue', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  protected calculateDueFeesAgency(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelStaffPaymentBillController.calculateDueFeesAgency
    // business logic not yet extracted for calculateDueFeesAgency — see eir::uir's module docs
    console.warn("calculateDueFeesAgency: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settleBillAgent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: channelStaffPaymentBillController.settleBillAgent
    // business logic not yet extracted for settleBillAgent — see eir::uir's module docs
    console.warn("settleBillAgent: business logic not yet extracted — see eir::uir's module docs");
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
}

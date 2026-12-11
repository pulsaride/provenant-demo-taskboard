import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CollectingCentrePaymentControllerApi } from '../api/collecting-centre-payment-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { CollectingCentrePaymentControllerSelectedCCpaymentBillsView, PaymentMethod } from '../api/models';

@Component({
  selector: 'app-sent-payment-to-collecting-centre',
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
      <button type="button" (click)="makeNull()" [disabled]="submitting()">New Bill</button>
      <label>From Date</label>
      <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
      <label>To Date</label>
      <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
      <label class="mt-1">Select Collecting Centre</label>
      <!-- TODO(widget): p:autoComplete bound to currentCollectingCentre not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <button type="button" (click)="processCollectingCentrePayment()" [disabled]="submitting()">Select</button>
      <!-- TODO(widget): output bound to collectingCentrePaymentController.currentCollectingCentre.code not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to collectingCentrePaymentController.currentCollectingCentre.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <label>to</label>
      <span>{{ displayValues.toDate }}</span>
      <button type="button" (click)="exportSelectedBillsToExcel()" [disabled]="submitting()">Download</button>
      <!-- TODO(widget): p:dataTable bound to collectingCentrePaymentController.selectedCCpaymentBills not emitted: table_attributes_unsupported (column:class) -->
      <button type="button" (click)="settlePaymentBill()" [disabled]="submitting()">Settle Payment</button>
      <label>Before Transaction Balance in Collcting Centre</label>
      <span>{{ displayValues.startingBalanseInCC }}</span>
      <label>Amount paid to the Collection Centre during this period.</label>
      <span>{{ displayValues.periodPaidAmount }}</span>
      <label>After Transaction Balance in Collcting Centre</label>
      <span>{{ displayValues.finalEndingBalanseInCC }}</span>
      <label>Total Paying Amount ( Acoding to CC Balabce )</label>
      <span>{{ displayValues.payingBalanceAcodingToCCBalabce }}</span>
      <label>Total Receive from Collcting Centre</label>
      <span>{{ displayValues.totalCCReceiveAmount }}</span>
      <label>Transaction Amount</label>
      <span>{{ displayValues.periodCCBillHospitalTotal }}</span>
      <label>Total Due to Collcting Centre</label>
      <span>{{ displayValues.totalCCAmount }}</span>
      <label>Payment Method</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select Payment method</option>
        @for (item of paymentMethodsWithoutCreditOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <label>Total Payment Completed for this month</label>
      <span>{{ displayValues.duePaymentAmount }}</span>
    </form>
  `,
})
export class SentPaymentToCollectingCentreComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodsWithoutCreditOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; startingBalanseInCC: number; periodPaidAmount: number; finalEndingBalanseInCC: number; payingBalanceAcodingToCCBalabce: number; totalCCReceiveAmount: number; periodCCBillHospitalTotal: number; totalCCAmount: number; duePaymentAmount: number } = { fromDate: '', toDate: '', startingBalanseInCC: 0, periodPaidAmount: 0, finalEndingBalanseInCC: 0, payingBalanceAcodingToCCBalabce: 0, totalCCReceiveAmount: 0, periodCCBillHospitalTotal: 0, totalCCAmount: 0, duePaymentAmount: 0 };
  protected readonly form = this.fb.nonNullable.group({
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected collectingCentrePaymentController: { fromDate: string | null; toDate: string | null; periodCCBillHospitalTotal: number | null; periodCCBillCCFeeTotal: number | null; startingBalanseInCC: number | null; periodPaidAmount: number | null; finalEndingBalanseInCC: number | null; payingBalanceAcodingToCCBalabce: number | null; totalCCReceiveAmount: number | null; totalCCAmount: number | null; paymentMethod: PaymentMethod | null; duePaymentAmount: number | null; selectedCCpaymentBills: CollectingCentrePaymentControllerSelectedCCpaymentBillsView[] } = { fromDate: null, toDate: null, periodCCBillHospitalTotal: null, periodCCBillCCFeeTotal: null, startingBalanseInCC: null, periodPaidAmount: null, finalEndingBalanseInCC: null, payingBalanceAcodingToCCBalabce: null, totalCCReceiveAmount: null, totalCCAmount: null, paymentMethod: null, duePaymentAmount: null, selectedCCpaymentBills: [] };

  protected enumController: { paymentMethodsWithoutCredit: Record<string, string>[] } = { paymentMethodsWithoutCredit: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly collectingCentrePaymentControllerApi: CollectingCentrePaymentControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.collectingCentrePaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.collectingCentrePaymentController.fromDate = value; /* TODO(read): scalar_control_not_proven: collectingCentrePaymentController.fromDate */ },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.fromDate', error); },
    });
    this.collectingCentrePaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.collectingCentrePaymentController.toDate = value; /* TODO(read): scalar_control_not_proven: collectingCentrePaymentController.toDate */ },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.toDate', error); },
    });
    this.collectingCentrePaymentControllerApi.getPeriodCCBillHospitalTotal().subscribe({
      next: (value) => { this.collectingCentrePaymentController.periodCCBillHospitalTotal = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.periodCCBillHospitalTotal', error); },
    });
    this.collectingCentrePaymentControllerApi.getPeriodCCBillCCFeeTotal().subscribe({
      next: (value) => { this.collectingCentrePaymentController.periodCCBillCCFeeTotal = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.periodCCBillCCFeeTotal', error); },
    });
    this.collectingCentrePaymentControllerApi.getStartingBalanseInCC().subscribe({
      next: (value) => { this.collectingCentrePaymentController.startingBalanseInCC = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.startingBalanseInCC', error); },
    });
    this.collectingCentrePaymentControllerApi.getPeriodPaidAmount().subscribe({
      next: (value) => { this.collectingCentrePaymentController.periodPaidAmount = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.periodPaidAmount', error); },
    });
    this.collectingCentrePaymentControllerApi.getFinalEndingBalanseInCC().subscribe({
      next: (value) => { this.collectingCentrePaymentController.finalEndingBalanseInCC = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.finalEndingBalanseInCC', error); },
    });
    this.collectingCentrePaymentControllerApi.getPayingBalanceAcodingToCCBalabce().subscribe({
      next: (value) => { this.collectingCentrePaymentController.payingBalanceAcodingToCCBalabce = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.payingBalanceAcodingToCCBalabce', error); },
    });
    this.collectingCentrePaymentControllerApi.getTotalCCReceiveAmount().subscribe({
      next: (value) => { this.collectingCentrePaymentController.totalCCReceiveAmount = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.totalCCReceiveAmount', error); },
    });
    this.collectingCentrePaymentControllerApi.getTotalCCAmount().subscribe({
      next: (value) => { this.collectingCentrePaymentController.totalCCAmount = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.totalCCAmount', error); },
    });
    this.collectingCentrePaymentControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.collectingCentrePaymentController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.enumController.paymentMethodsWithoutCredit = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit', error); },
    });
    this.collectingCentrePaymentControllerApi.getDuePaymentAmount().subscribe({
      next: (value) => { this.collectingCentrePaymentController.duePaymentAmount = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.duePaymentAmount', error); },
    });
    this.collectingCentrePaymentControllerApi.getSelectedCCpaymentBills().subscribe({
      next: (value) => { this.collectingCentrePaymentController.selectedCCpaymentBills = value;  },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.selectedCCpaymentBills', error); },
    });
    this.enumControllerApi.getPaymentMethodsWithoutCredit().subscribe({
      next: (value) => { this.paymentMethodsWithoutCreditOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodsWithoutCredit items', error); },
    });
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentrePaymentController.makeNull
    // business logic not yet extracted for makeNull — see eir::uir's module docs
    console.warn("makeNull: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected processCollectingCentrePayment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentrePaymentController.processCollectingCentrePayment
    // business logic not yet extracted for processCollectingCentrePayment — see eir::uir's module docs
    console.warn("processCollectingCentrePayment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportSelectedBillsToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentrePaymentController.exportSelectedBillsToExcel
    // business logic not yet extracted for exportSelectedBillsToExcel — see eir::uir's module docs
    console.warn("exportSelectedBillsToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected settlePaymentBill(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: collectingCentrePaymentController.settlePaymentBill
    // business logic not yet extracted for settlePaymentBill — see eir::uir's module docs
    console.warn("settlePaymentBill: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

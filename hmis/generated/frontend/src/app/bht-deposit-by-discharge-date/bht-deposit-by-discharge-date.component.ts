import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-bht-deposit-by-discharge-date',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="disBhtPySummerries()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">Select Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="creditCompany" type="text" formControlName="creditCompany" />
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateBasis" formControlName="dateBasis">
        <option value="createdAt">Payment/Bill Date</option>
        <option value="dischargeDate">Discharge Date</option>
        <option value="admissionDate">Admission Date</option>
      </select>
      <button type="submit" [disabled]="submitting()">Fill</button>
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.bil not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.cancel not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.refund not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
      <span>{{ displayValues.totalValue }}</span>
      <span>{{ displayValues.cancelledTotal }}</span>
      <span>{{ displayValues.refundTotal }}</span>
    </form>
  `,
})
export class BhtDepositByDischargeDateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { totalValue: number; cancelledTotal: number; refundTotal: number } = { totalValue: 0, cancelledTotal: 0, refundTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    creditCompany: [''],
    dateBasis: [''],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected mdInwardReportController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; dateBasis: string | null; totalValue: number | null; cancelledTotal: number | null; refundTotal: number | null } = { fromDate: null, toDate: null, paymentMethod: null, dateBasis: null, totalValue: null, cancelledTotal: null, refundTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly mdInwardReportControllerApi: MdInwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/bht_deposit_by_discharge_date.xhtml@3681)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.mdInwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdInwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.fromDate', error); },
    });
    this.mdInwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdInwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.toDate', error); },
    });
    this.mdInwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.mdInwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.mdInwardReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.mdInwardReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.dateBasis', error); },
    });
    this.mdInwardReportControllerApi.getTotalValue().subscribe({
      next: (value) => { this.mdInwardReportController.totalValue = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.totalValue', error); },
    });
    this.mdInwardReportControllerApi.getCancelledTotal().subscribe({
      next: (value) => { this.mdInwardReportController.cancelledTotal = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.cancelledTotal', error); },
    });
    this.mdInwardReportControllerApi.getRefundTotal().subscribe({
      next: (value) => { this.mdInwardReportController.refundTotal = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.refundTotal', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected disBhtPySummerries(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.disBhtPySummerries
    // business logic not yet extracted for disBhtPySummerries — see eir::uir's module docs
    console.warn("disBhtPySummerries: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportControllerApi } from '../api/inward-report-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-professional-done-payment',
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Types</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Credit Companies</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="dateBasis" formControlName="dateBasis">
        <option value="createdAt">Created Date (default)</option>
        <option value="admissionDate">Admission Date</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to dateBasis not reproduced: class -->
      <button type="button" (click)="fillProfessionalPaymentDone()" [disabled]="submitting()">Process By Created Date(Inward)</button>
      <button type="button" (click)="fillProfessionalPaymentDoneOPD()" [disabled]="submitting()">Process By Created Date(OPD)</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): p:dataTable bound to inwardReportController.billedBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController.cancelledBill not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to inwardReportController.refundBill not emitted: endpoint_not_available -->
      <span>{{ displayValues.totalBilledBill }}</span>
      <span>{{ displayValues.totalCancelledBill }}</span>
      <span>{{ displayValues.totalRefundBill }}</span>
    </form>
  `,
})
export class InwardReportProfessionalDonePaymentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; totalBilledBill: number; totalCancelledBill: number; totalRefundBill: number } = { fromDate: '', toDate: '', totalBilledBill: 0, totalCancelledBill: 0, totalRefundBill: 0 };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    dateBasis: [''],
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; dateBasis: string | null; totalBilledBill: number | null; totalCancelledBill: number | null; totalRefundBill: number | null } = { fromDate: null, toDate: null, paymentMethod: null, dateBasis: null, totalBilledBill: null, totalCancelledBill: null, totalRefundBill: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportControllerApi: InwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_professional_done_payment.xhtml@4299)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.inwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.fromDate', error); },
    });
    this.inwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.inwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.toDate', error); },
    });
    this.inwardReportControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportControllerApi.getDateBasis().subscribe({
      next: (value) => { this.inwardReportController.dateBasis = value; if (value != null) { this.form.patchValue({ dateBasis: value }); } },
      error: (error: unknown) => { console.error('inwardReportController.dateBasis', error); },
    });
    this.inwardReportControllerApi.getTotalBilledBill().subscribe({
      next: (value) => { this.inwardReportController.totalBilledBill = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalBilledBill', error); },
    });
    this.inwardReportControllerApi.getTotalCancelledBill().subscribe({
      next: (value) => { this.inwardReportController.totalCancelledBill = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalCancelledBill', error); },
    });
    this.inwardReportControllerApi.getTotalRefundBill().subscribe({
      next: (value) => { this.inwardReportController.totalRefundBill = value;  },
      error: (error: unknown) => { console.error('inwardReportController.totalRefundBill', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected fillProfessionalPaymentDone(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController.fillProfessionalPaymentDone
    // business logic not yet extracted for fillProfessionalPaymentDone — see eir::uir's module docs
    console.warn("fillProfessionalPaymentDone: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected fillProfessionalPaymentDoneOPD(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController.fillProfessionalPaymentDoneOPD
    // business logic not yet extracted for fillProfessionalPaymentDoneOPD — see eir::uir's module docs
    console.warn("fillProfessionalPaymentDoneOPD: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

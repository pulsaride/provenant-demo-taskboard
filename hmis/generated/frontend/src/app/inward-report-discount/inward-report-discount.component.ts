import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { InwardReportController1Api } from '../api/inward-report-controller1.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-discount',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createBHTDiscountTable()" data-legacy-body>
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
        <option [ngValue]="null">All Admission Types</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Credit Companies</option>
        @for (item of creditCompaniesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget): admcc:admission_search bound to patientEncounter not emitted: widget_not_proven -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to inwardReportController1.billItems not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class InwardReportDiscountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly creditCompaniesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  protected inwardReportController1: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; inwardGross: number | null; inwardMargin: number | null; inwardDiscount: number | null; inwardNetValue: number | null } = { fromDate: null, toDate: null, paymentMethod: null, inwardGross: null, inwardMargin: null, inwardDiscount: null, inwardNetValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly inwardReportController1Api: InwardReportController1Api,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_discount.xhtml@4159)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.inwardReportController1Api.getFromDate().subscribe({
      next: (value) => { this.inwardReportController1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.fromDate', error); },
    });
    this.inwardReportController1Api.getToDate().subscribe({
      next: (value) => { this.inwardReportController1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('inwardReportController1.toDate', error); },
    });
    this.inwardReportController1Api.getPaymentMethod().subscribe({
      next: (value) => { this.inwardReportController1.paymentMethod = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.inwardReportController1Api.getInwardGross().subscribe({
      next: (value) => { this.inwardReportController1.inwardGross = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardGross', error); },
    });
    this.inwardReportController1Api.getInwardMargin().subscribe({
      next: (value) => { this.inwardReportController1.inwardMargin = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardMargin', error); },
    });
    this.inwardReportController1Api.getInwardDiscount().subscribe({
      next: (value) => { this.inwardReportController1.inwardDiscount = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardDiscount', error); },
    });
    this.inwardReportController1Api.getInwardNetValue().subscribe({
      next: (value) => { this.inwardReportController1.inwardNetValue = value;  },
      error: (error: unknown) => { console.error('inwardReportController1.inwardNetValue', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected createBHTDiscountTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: inwardReportController1.createBHTDiscountTable
    // business logic not yet extracted for createBHTDiscountTable — see eir::uir's module docs
    console.warn("createBHTDiscountTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BhtSummeryFinalizedControllerApi } from '../api/bht-summery-finalized-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-inward-report-bht-inward-vat',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createBhtInwardVatTable()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">Select Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">All BHT Types</option>
        @for (item of paymentMethodForAdmissionOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(widget): p:dataTable bound to bhtSummeryFinalizedController.bhtWithVats not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class InwardReportBhtInwardVatComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly paymentMethodForAdmissionOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected bhtSummeryFinalizedController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; totalDoc: number | null; totalMed: number | null; totalRoom: number | null; totalHos: number | null; totalVat: number | null; totalDiscount: number | null; totalNet: number | null } = { fromDate: null, toDate: null, paymentMethod: null, totalDoc: null, totalMed: null, totalRoom: null, totalHos: null, totalVat: null, totalDiscount: null, totalNet: null };

  protected enumController: { paymentMethodForAdmission: Record<string, string>[] } = { paymentMethodForAdmission: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly bhtSummeryFinalizedControllerApi: BhtSummeryFinalizedControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/inward/inward_report_bht_inward_vat.xhtml@2545)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.bhtSummeryFinalizedControllerApi.getFromDate().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.fromDate', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getToDate().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.toDate', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.paymentMethod', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.enumController.paymentMethodForAdmission = value;  },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalDoc().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalDoc = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalDoc', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalMed().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalMed = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalMed', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalRoom().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalRoom = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalRoom', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalHos().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalHos = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalHos', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalVat().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalVat = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalVat', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalDiscount().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalDiscount = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalDiscount', error); },
    });
    this.bhtSummeryFinalizedControllerApi.getTotalNet().subscribe({
      next: (value) => { this.bhtSummeryFinalizedController.totalNet = value;  },
      error: (error: unknown) => { console.error('bhtSummeryFinalizedController.totalNet', error); },
    });
    this.enumControllerApi.getPaymentMethodForAdmission().subscribe({
      next: (value) => { this.paymentMethodForAdmissionOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.paymentMethodForAdmission items', error); },
    });
  }

  protected createBhtInwardVatTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: bhtSummeryFinalizedController.createBhtInwardVatTable
    // business logic not yet extracted for createBhtInwardVatTable — see eir::uir's module docs
    console.warn("createBhtInwardVatTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

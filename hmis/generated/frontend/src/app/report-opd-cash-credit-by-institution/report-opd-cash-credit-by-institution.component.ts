import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionLabSumeryControllerApi } from '../api/institution-lab-sumery-controller.api';
import { PaymentMethod } from '../api/models';

@Component({
  selector: 'app-report-opd-cash-credit-by-institution',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createTableCashCreditBills()" data-legacy-body>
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
      <select id="paymentMethod" formControlName="paymentMethod">
        <option [ngValue]="null">Select</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to paymentMethod not reproduced: autoWidth, class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, validation_message:requiredMessage -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to institutionLabSumeryController.billBills not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to institutionLabSumeryController.canBills not emitted: table_attributes_unsupported (column:rendered) -->
      <!-- TODO(widget): p:dataTable bound to institutionLabSumeryController.refBills not emitted: table_attributes_unsupported (column:rendered) -->
    </form>
  `,
})
export class ReportOpdCashCreditByInstitutionComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    paymentMethod: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected institutionLabSumeryController: { fromDate: string | null; toDate: string | null; paymentMethod: PaymentMethod | null; paymentMethord: PaymentMethod[]; totalBill: number | null; totalCan: number | null; totalRef: number | null } = { fromDate: null, toDate: null, paymentMethod: null, paymentMethord: [], totalBill: null, totalCan: null, totalRef: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly institutionLabSumeryControllerApi: InstitutionLabSumeryControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.institutionLabSumeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.institutionLabSumeryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.fromDate', error); },
    });
    this.institutionLabSumeryControllerApi.getToDate().subscribe({
      next: (value) => { this.institutionLabSumeryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('institutionLabSumeryController.toDate', error); },
    });
    this.institutionLabSumeryControllerApi.getPaymentMethod().subscribe({
      next: (value) => { this.institutionLabSumeryController.paymentMethod = value;  },
      error: (error: unknown) => { console.error('institutionLabSumeryController.paymentMethod', error); },
    });
    this.institutionLabSumeryControllerApi.getPaymentMethord().subscribe({
      next: (value) => { this.institutionLabSumeryController.paymentMethord = value;  },
      error: (error: unknown) => { console.error('institutionLabSumeryController.paymentMethord', error); },
    });
    this.institutionLabSumeryControllerApi.getTotalBill().subscribe({
      next: (value) => { this.institutionLabSumeryController.totalBill = value;  },
      error: (error: unknown) => { console.error('institutionLabSumeryController.totalBill', error); },
    });
    this.institutionLabSumeryControllerApi.getTotalCan().subscribe({
      next: (value) => { this.institutionLabSumeryController.totalCan = value;  },
      error: (error: unknown) => { console.error('institutionLabSumeryController.totalCan', error); },
    });
    this.institutionLabSumeryControllerApi.getTotalRef().subscribe({
      next: (value) => { this.institutionLabSumeryController.totalRef = value;  },
      error: (error: unknown) => { console.error('institutionLabSumeryController.totalRef', error); },
    });
  }

  protected createTableCashCreditBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: institutionLabSumeryController.createTableCashCreditBills
    // business logic not yet extracted for createTableCashCreditBills — see eir::uir's module docs
    console.warn("createTableCashCreditBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

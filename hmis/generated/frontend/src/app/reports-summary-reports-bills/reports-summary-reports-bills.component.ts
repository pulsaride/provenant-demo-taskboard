import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EnumControllerApi } from '../api/enum-controller.api';
import { PharmacySummaryReportControllerApi } from '../api/pharmacy-summary-report-controller.api';
import { BillClassType, BillType, BillTypeAtomic } from '../api/models';

@Component({
  selector: 'app-reports-summary-reports-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="listBills()" data-legacy-body>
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
      <label for="fromDate" class="mx-3">From</label>
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, pattern -->
      <label for="toDate" class="mx-3">To</label>
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
      <label for="institution" class="mx-3">Institution</label>
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">All Institutions</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: filter -->
      <label for="site" class="mx-3">Site</label>
      <select id="site" formControlName="site">
        <option [ngValue]="null">All Sites</option>
        @for (item of sitesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to site not reproduced: filter -->
      <label for="department" class="mx-3">Department</label>
      <select id="department" formControlName="department">
        <option [ngValue]="null">All Departments</option>
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to department not reproduced: filter -->
      <label for="billTypeAtomic" class="mx-3">Bill Type (Atomic)</label>
      <select id="billTypeAtomic" formControlName="billTypeAtomic">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesAtomicOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billTypeAtomic not reproduced: class, filter, filterMatchMode -->
      <label for="billType" class="mx-3">Bill Type</label>
      <select id="billType" formControlName="billType">
        <option [ngValue]="null">All Types</option>
        @for (item of billTypesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to billType not reproduced: class -->
      <label for="billClassType" class="mx-3">Class Type</label>
      <select id="billClassType" formControlName="billClassType">
        <option [ngValue]="null">All Class Types</option>
        <!-- TODO(options): not emitted: enum_options_not_proven:item_value_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to billClassType not reproduced: class -->
      <button type="submit" [disabled]="submitting()">List</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySummaryReportController.bills not emitted: table_attributes_unsupported (column:rendered, column:sortBy) -->
      <!-- TODO(p:ajax event= process=cmbIns update=cmbDept) bound to institution: ajax_without_listener_updates_view -->
      <!-- TODO(p:ajax event= process=siteMenu update=cmbDept) bound to site: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ReportsSummaryReportsBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly sitesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly billTypesAtomicOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly billTypesOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    site: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    department: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billTypeAtomic: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    billClassType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected enumController: { billClassTypes: Record<string, string>[] } = { billClassTypes: [] };

  protected pharmacySummaryReportController: { fromDate: string | null; toDate: string | null; billTypeAtomic: BillTypeAtomic | null; billType: BillType | null; billClassType: BillClassType | null; total: number | null; discount: number | null; netTotal: number | null } = { fromDate: null, toDate: null, billTypeAtomic: null, billType: null, billClassType: null, total: null, discount: null, netTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly enumControllerApi: EnumControllerApi,
    private readonly pharmacySummaryReportControllerApi: PharmacySummaryReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySummaryReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.fromDate', error); },
    });
    this.pharmacySummaryReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySummaryReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.toDate', error); },
    });
    this.pharmacySummaryReportControllerApi.getBillTypeAtomic().subscribe({
      next: (value) => { this.pharmacySummaryReportController.billTypeAtomic = value;  },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.billTypeAtomic', error); },
    });
    this.pharmacySummaryReportControllerApi.getBillType().subscribe({
      next: (value) => { this.pharmacySummaryReportController.billType = value;  },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.billType', error); },
    });
    this.pharmacySummaryReportControllerApi.getBillClassType().subscribe({
      next: (value) => { this.pharmacySummaryReportController.billClassType = value;  },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.billClassType', error); },
    });
    this.enumControllerApi.getBillClassTypes().subscribe({
      next: (value) => { this.enumController.billClassTypes = value;  },
      error: (error: unknown) => { console.error('enumController.billClassTypes', error); },
    });
    this.pharmacySummaryReportControllerApi.getTotal().subscribe({
      next: (value) => { this.pharmacySummaryReportController.total = value;  },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.total', error); },
    });
    this.pharmacySummaryReportControllerApi.getDiscount().subscribe({
      next: (value) => { this.pharmacySummaryReportController.discount = value;  },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.discount', error); },
    });
    this.pharmacySummaryReportControllerApi.getNetTotal().subscribe({
      next: (value) => { this.pharmacySummaryReportController.netTotal = value;  },
      error: (error: unknown) => { console.error('pharmacySummaryReportController.netTotal', error); },
    });
    this.enumControllerApi.getBillTypesAtomic$1().subscribe({
      next: (value) => { this.billTypesAtomicOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypesAtomic~1 items', error); },
    });
    this.enumControllerApi.getBillTypes$1().subscribe({
      next: (value) => { this.billTypesOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.billTypes~1 items', error); },
    });
  }

  protected listBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacySummaryReportController.listBills
    // business logic not yet extracted for listBills — see eir::uir's module docs
    console.warn("listBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

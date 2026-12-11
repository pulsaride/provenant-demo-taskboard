import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InstitutionLabSumeryControllerApi } from '../api/institution-lab-sumery-controller.api';

@Component({
  selector: 'app-report-income-with-credit-by-institution-for-build-bills',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createLabBills()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="institution" formControlName="institution">
        <option [ngValue]="null">Select Institution</option>
        @for (item of companiesOptions(); track $index) {
          <option [ngValue]="item.value">{{ item.label }}</option>
        }
      </select>
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: autoWidth, class, validation_message:requiredMessage -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100 mx-4" />
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to institutionLabSumeryController.labBilleds not emitted: table_attributes_unsupported (column:headerText, sortBy) -->
    </form>
  `,
})
export class ReportIncomeWithCreditByInstitutionForBuildBillsComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(options): populate from the legacy items property (declared List<Institution>); not extracted yet
  protected readonly companiesOptions = signal<ReadonlyArray<{ label: string; value: string }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
    netTotal: [0],
  });


  protected institutionLabSumeryController: { fromDate: string | null; toDate: string | null; netTotal: number | null } = { fromDate: null, toDate: null, netTotal: null };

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
    this.institutionLabSumeryControllerApi.getNetTotal().subscribe({
      next: (value) => { this.institutionLabSumeryController.netTotal = value; /* TODO(read): scalar_control_not_proven: institutionLabSumeryController.netTotal */ },
      error: (error: unknown) => { console.error('institutionLabSumeryController.netTotal', error); },
    });
  }

  protected createLabBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: institutionLabSumeryController.createLabBills
    // business logic not yet extracted for createLabBills — see eir::uir's module docs
    console.warn("createLabBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

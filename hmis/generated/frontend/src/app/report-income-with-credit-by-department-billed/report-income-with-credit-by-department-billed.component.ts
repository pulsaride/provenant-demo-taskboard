import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReport1Api } from '../api/common-report1.api';

@Component({
  selector: 'app-report-income-with-credit-by-department-billed',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createWithCreditbyDepartmentBilled()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="radio" formControlName="radio">
        <option value="1">All</option>
        <option value="2">Only OPD</option>
        <option value="3">Only Channel</option>
        <option value="4">Only Pharmacy</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to radio not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to commonReport1.biledBills not emitted: table_attributes_unsupported (column:headerText, column:rendered, column:sortBy) -->
    </form>
  `,
})
export class ReportIncomeWithCreditByDepartmentBilledComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    radio: [''],
  });


  protected commonReport1: { fromDate: string | null; toDate: string | null; radio: string | null; discount: number | null; staffTotal: number | null; vat: number | null } = { fromDate: null, toDate: null, radio: null, discount: null, staffTotal: null, vat: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly commonReport1Api: CommonReport1Api,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.commonReport1Api.getFromDate().subscribe({
      next: (value) => { this.commonReport1.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('commonReport1.fromDate', error); },
    });
    this.commonReport1Api.getToDate().subscribe({
      next: (value) => { this.commonReport1.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('commonReport1.toDate', error); },
    });
    this.commonReport1Api.getRadio().subscribe({
      next: (value) => { this.commonReport1.radio = value; if (value != null) { this.form.patchValue({ radio: value }); } },
      error: (error: unknown) => { console.error('commonReport1.radio', error); },
    });
    this.commonReport1Api.getDiscount().subscribe({
      next: (value) => { this.commonReport1.discount = value;  },
      error: (error: unknown) => { console.error('commonReport1.discount', error); },
    });
    this.commonReport1Api.getStaffTotal().subscribe({
      next: (value) => { this.commonReport1.staffTotal = value;  },
      error: (error: unknown) => { console.error('commonReport1.staffTotal', error); },
    });
    this.commonReport1Api.getVat().subscribe({
      next: (value) => { this.commonReport1.vat = value;  },
      error: (error: unknown) => { console.error('commonReport1.vat', error); },
    });
  }

  protected createWithCreditbyDepartmentBilled(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport1.createWithCreditbyDepartmentBilled
    // business logic not yet extracted for createWithCreditbyDepartmentBilled — see eir::uir's module docs
    console.warn("createWithCreditbyDepartmentBilled: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

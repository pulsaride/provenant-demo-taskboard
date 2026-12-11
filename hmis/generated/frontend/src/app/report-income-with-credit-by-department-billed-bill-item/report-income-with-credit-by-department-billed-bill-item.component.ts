import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonReport1Api } from '../api/common-report1.api';

@Component({
  selector: 'app-report-income-with-credit-by-department-billed-bill-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createWithCreditbyDepartmentBilledBillItem()" data-legacy-body>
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
      <!-- TODO(widget): au:complete_opd_service_Investigation bound to item not emitted: widget_not_proven -->
      <!-- TODO(widget): au:complete_opd_catagery_service_Investigation bound to category not emitted: widget_not_proven -->
      <!-- TODO(widget): p:autoComplete bound to incomeDepartment not emitted: widget_attributes_unsupported (rendered) -->
      <button type="submit" [disabled]="submitting()">Process </button>
      <!-- TODO(widget): p:dataTable bound to commonReport1.billItems not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
    </form>
  `,
})
export class ReportIncomeWithCreditByDepartmentBilledBillItemComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected commonReport1: { fromDate: string | null; toDate: string | null; total: number | null; discount: number | null; staffTotal: number | null; vat: number | null } = { fromDate: null, toDate: null, total: null, discount: null, staffTotal: null, vat: null };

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
    this.commonReport1Api.getTotal().subscribe({
      next: (value) => { this.commonReport1.total = value;  },
      error: (error: unknown) => { console.error('commonReport1.total', error); },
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

  protected createWithCreditbyDepartmentBilledBillItem(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: commonReport1.createWithCreditbyDepartmentBilledBillItem
    // business logic not yet extracted for createWithCreditbyDepartmentBilledBillItem — see eir::uir's module docs
    console.warn("createWithCreditbyDepartmentBilledBillItem: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

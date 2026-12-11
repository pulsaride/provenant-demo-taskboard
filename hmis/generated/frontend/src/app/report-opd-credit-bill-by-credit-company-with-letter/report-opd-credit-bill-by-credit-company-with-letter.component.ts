import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CreditSummeryControllerApi } from '../api/credit-summery-controller.api';

@Component({
  selector: 'app-report-opd-credit-bill-by-credit-company-with-letter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCreditDueTable()" data-legacy-body>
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
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="vatRegNo" type="text" formControlName="vatRegNo" class="w-100 mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to vatRegNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="invoceNo" type="text" formControlName="invoceNo" class="w-100 mx-4" />
      <!-- TODO(widget-attributes): attributes bound to invoceNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="withFooter" type="checkbox" formControlName="withFooter" />
      <!-- TODO(widget-attributes): attributes bound to withFooter not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to creditSummeryController.creditBills not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class ReportOpdCreditBillByCreditCompanyWithLetterComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    institution: [''],
    vatRegNo: [''],
    invoceNo: [''],
    withFooter: [false],
  });


  protected creditSummeryController: { fromDate: string | null; toDate: string | null; totalVatCalculatedValue: number | null; totalVat: number | null } = { fromDate: null, toDate: null, totalVatCalculatedValue: null, totalVat: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly creditSummeryControllerApi: CreditSummeryControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportInstitution/report_opd_credit_bill_by_credit_company_with_letter.xhtml@8403)
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportInstitution/report_opd_credit_bill_by_credit_company_with_letter.xhtml@8629)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.creditSummeryControllerApi.getFromDate().subscribe({
      next: (value) => { this.creditSummeryController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('creditSummeryController.fromDate', error); },
    });
    this.creditSummeryControllerApi.getToDate().subscribe({
      next: (value) => { this.creditSummeryController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('creditSummeryController.toDate', error); },
    });
    this.creditSummeryControllerApi.getTotalVatCalculatedValue().subscribe({
      next: (value) => { this.creditSummeryController.totalVatCalculatedValue = value;  },
      error: (error: unknown) => { console.error('creditSummeryController.totalVatCalculatedValue', error); },
    });
    this.creditSummeryControllerApi.getTotalVat().subscribe({
      next: (value) => { this.creditSummeryController.totalVat = value;  },
      error: (error: unknown) => { console.error('creditSummeryController.totalVat', error); },
    });
  }

  protected createCreditDueTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): entity_converter_not_proven:converter_not_unique: creditSummeryController.createCreditDueTable
    // business logic not yet extracted for createCreditDueTable — see eir::uir's module docs
    console.warn("createCreditDueTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

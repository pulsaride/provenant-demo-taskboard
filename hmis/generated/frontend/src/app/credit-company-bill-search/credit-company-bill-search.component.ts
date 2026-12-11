import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-credit-company-bill-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCreditTable()" data-legacy-body>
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
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: inputStyleClass, navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="netTotal" type="text" formControlName="netTotal" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to netTotal not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromInstitution" type="text" formControlName="fromInstitution" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to fromInstitution not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bank" type="text" formControlName="bank" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to bank not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="number" type="text" formControlName="number" class="w-100" />
      <!-- TODO(widget-attributes): attributes bound to number not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="settledBillType" formControlName="settledBillType">
        <!-- TODO(options): not emitted: item_attributes_unsupported -->
        <option value="IP">Inpatient Bills(IP)</option>
        <option value="OP">Outpatient Bills(OP)</option>
        <option value="PACKAGE">Package Bills (PACKAGE)</option>
        <option value="PHARMACY">Pharmacy Bills (PHARMACY)</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to settledBillType not reproduced: class -->
      <button type="submit" [disabled]="submitting()">Search </button>
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
      <!-- TODO(p:ajax event= update=&#64;all) bound to settledBillType: ajax_update_search_expression:&#64;all -->
    </form>
  `,
})
export class CreditCompanyBillSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    netTotal: [''],
    fromInstitution: [''],
    bank: [''],
    number: [''],
    settledBillType: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null; settledBillType: string | null } = { fromDate: null, toDate: null, settledBillType: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToBillPreview(path): argument binding unproven, no call emitted (source: src/main/webapp/credit/credit_company_bill_search.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.searchControllerApi.getFromDate().subscribe({
      next: (value) => { this.searchController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('searchController.fromDate', error); },
    });
    this.searchControllerApi.getToDate().subscribe({
      next: (value) => { this.searchController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('searchController.toDate', error); },
    });
    this.searchControllerApi.getSettledBillType().subscribe({
      next: (value) => { this.searchController.settledBillType = value; if (value != null) { this.form.patchValue({ settledBillType: value }); } },
      error: (error: unknown) => { console.error('searchController.settledBillType', error); },
    });
  }

  protected createCreditTable(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createCreditTable
    // business logic not yet extracted for createCreditTable — see eir::uir's module docs
    console.warn("createCreditTable: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

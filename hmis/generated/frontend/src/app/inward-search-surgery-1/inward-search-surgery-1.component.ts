import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SearchControllerApi } from '../api/search-controller.api';

@Component({
  selector: 'app-inward-search-surgery-1',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createInwardSurgeryBillsReport()" data-legacy-body>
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
      <button type="submit" [disabled]="submitting()">Search</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNo" type="text" formControlName="billNo" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="bhtNo" type="text" formControlName="bhtNo" />
      <!-- TODO(widget-attributes): attributes bound to bhtNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="itemName" type="text" formControlName="itemName" />
      <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffName" type="text" formControlName="staffName" />
      <!-- TODO(widget-attributes): attributes bound to staffName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" />
      <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientPhone" type="text" formControlName="patientPhone" />
      <!-- TODO(widget-attributes): attributes bound to patientPhone not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <!-- TODO(widget): p:dataTable bound to searchController.bills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class InwardSearchSurgery1Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    bhtNo: [''],
    itemName: [''],
    staffName: [''],
    patientName: [''],
    patientPhone: [''],
    total: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}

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
  }

  protected createInwardSurgeryBillsReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: field toDepartment: entity_relation: searchController.createInwardSurgeryBillsReport
    // business logic not yet extracted for createInwardSurgeryBillsReport — see eir::uir's module docs
    console.warn("createInwardSurgeryBillsReport: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

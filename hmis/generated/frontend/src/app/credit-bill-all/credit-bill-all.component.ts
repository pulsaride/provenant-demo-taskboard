import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MdInwardReportControllerApi } from '../api/md-inward-report-controller.api';

@Component({
  selector: 'app-credit-bill-all',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCreditInwardOpdPharmacyBills()" data-legacy-body>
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
      <select id="string" formControlName="string">
        <option value="3">All</option>
        <option value="0">Inward</option>
        <option value="1">OPD</option>
        <option value="2">Pharmacy</option>
      </select>
      <!-- TODO(widget-attributes): attributes bound to string not reproduced: class -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="institution" type="text" formControlName="institution" />
      <!-- TODO(widget-attributes): attributes bound to institution not reproduced: class, inputStyleClass -->
      <!-- TODO(ui_text): label_not_extracted -->
      <select id="admissionType" formControlName="admissionType">
        <option [ngValue]="null">All Admission Type</option>
        <!-- TODO(options): not emitted: entity_converter_not_proven:source_shape -->
      </select>
      <!-- TODO(widget-attributes): attributes bound to admissionType not reproduced: autoWidth, class -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to mdInwardReportController.bills not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
      <!-- TODO(f:ajax event=change process=&#64;this update=pan) bound to string: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class CreditBillAllComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    string: [''],
    institution: [''],
    admissionType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected mdInwardReportController: { fromDate: string | null; toDate: string | null; total: number | null } = { fromDate: null, toDate: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly mdInwardReportControllerApi: MdInwardReportControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/credit/credit_bill_all.xhtml@4137)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.mdInwardReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.mdInwardReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.fromDate', error); },
    });
    this.mdInwardReportControllerApi.getToDate().subscribe({
      next: (value) => { this.mdInwardReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('mdInwardReportController.toDate', error); },
    });
    this.mdInwardReportControllerApi.getTotal().subscribe({
      next: (value) => { this.mdInwardReportController.total = value;  },
      error: (error: unknown) => { console.error('mdInwardReportController.total', error); },
    });
  }

  protected createCreditInwardOpdPharmacyBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: mdInwardReportController.createCreditInwardOpdPharmacyBills
    // business logic not yet extracted for createCreditInwardOpdPharmacyBills — see eir::uir's module docs
    console.warn("createCreditInwardOpdPharmacyBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

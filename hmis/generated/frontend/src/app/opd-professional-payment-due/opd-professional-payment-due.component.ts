import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SearchControllerApi } from '../api/search-controller.api';
import { SearchControllerCreateDueFeeTableAllRequest } from '../api/models';

@Component({
  selector: 'app-opd-professional-payment-due',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createDueFeeTableAll()" data-legacy-body>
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
      <input id="billNo" type="text" formControlName="billNo" class="w-100 mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to billNo not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="patientName" type="text" formControlName="patientName" class="w-100 mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to patientName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="speciality" type="text" formControlName="speciality" class="w-100 mx-4" />
      <!-- TODO(widget-attributes): attributes bound to speciality not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="staffName" type="text" formControlName="staffName" class="w-100 mx-4" />
      <!-- TODO(widget-attributes): attributes bound to staffName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="itemName" type="text" formControlName="itemName" class="w-100 mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to itemName not reproduced: autocomplete -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="total" type="text" formControlName="total" class="w-100 mx-4 my-1" />
      <!-- TODO(widget-attributes): attributes bound to total not reproduced: autocomplete -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <button type="submit" [disabled]="submitting()">Excel </button>
      <!-- TODO(widget): p:dataTable bound to searchController.billFees not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class OpdProfessionalPaymentDueComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNo: [''],
    patientName: [''],
    speciality: [''],
    staffName: [''],
    itemName: [''],
    total: [''],
  });


  protected searchController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly searchControllerApi: SearchControllerApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@3401)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@5578)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@6041)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@6550)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@7058)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@7563)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@8067)
  // TODO(nav): outcome "/opd/payment_staff_bill" unresolved: target_view_not_captured (source: src/main/webapp/reportIncome/opd_professional_payment_due.xhtml@8551)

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

  protected createDueFeeTableAll(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const body = { fromDate: this.form.getRawValue().fromDate, toDate: this.form.getRawValue().toDate } as unknown as SearchControllerCreateDueFeeTableAllRequest;
    this.searchControllerApi.createDueFeeTableAll(body).subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('createDueFeeTableAll', error);
        this.submitting.set(false);
      },
    });
  }
}

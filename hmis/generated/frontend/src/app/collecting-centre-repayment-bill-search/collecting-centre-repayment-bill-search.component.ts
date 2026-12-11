import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CollectingCentrePaymentControllerApi } from '../api/collecting-centre-payment-controller.api';

@Component({
  selector: 'app-collecting-centre-repayment-bill-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
      <label>From Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <label>To Date</label>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, navigator, pattern -->
      <button type="button" (click)="findCollectingCentrePaymentBills()" [disabled]="submitting()">Search</button>
      <button type="button" (click)="exportPaymentBillsToExcel()" [disabled]="submitting()">Download</button>
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="billNumber" type="text" formControlName="billNumber" class="mb-2" placeholder="Bill No" />
      <!-- TODO(widget-attributes): attributes bound to billNumber not reproduced: autocomplete -->
      <!-- TODO(widget): p:autoComplete bound to currentCollectingCentre not emitted: entity_converter_not_proven:converter_attribute (converter, maxResults) -->
      <!-- TODO(widget): p:dataTable bound to collectingCentrePaymentController.paymentBills not emitted: endpoint_not_available -->
    </form>
  `,
})
export class CollectingCentreRepaymentBillSearchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    billNumber: [''],
  });


  protected collectingCentrePaymentController: { fromDate: string | null; toDate: string | null; billNumber: string | null } = { fromDate: null, toDate: null, billNumber: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly collectingCentrePaymentControllerApi: CollectingCentrePaymentControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_empty_outcome; action method navigateToViewCCPaymentBill(path): argument binding unproven, no call emitted (source: src/main/webapp/collecting_centre/collecting_centre_repayment_bill_search.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.collectingCentrePaymentControllerApi.getFromDate().subscribe({
      next: (value) => { this.collectingCentrePaymentController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.fromDate', error); },
    });
    this.collectingCentrePaymentControllerApi.getToDate().subscribe({
      next: (value) => { this.collectingCentrePaymentController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.toDate', error); },
    });
    this.collectingCentrePaymentControllerApi.getBillNumber().subscribe({
      next: (value) => { this.collectingCentrePaymentController.billNumber = value; if (value != null) { this.form.patchValue({ billNumber: value }); } },
      error: (error: unknown) => { console.error('collectingCentrePaymentController.billNumber', error); },
    });
  }

  protected findCollectingCentrePaymentBills(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentrePaymentController.findCollectingCentrePaymentBills
    // business logic not yet extracted for findCollectingCentrePaymentBills — see eir::uir's module docs
    console.warn("findCollectingCentrePaymentBills: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected exportPaymentBillsToExcel(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: collectingCentrePaymentController.exportPaymentBillsToExcel
    // business logic not yet extracted for exportPaymentBillsToExcel — see eir::uir's module docs
    console.warn("exportPaymentBillsToExcel: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

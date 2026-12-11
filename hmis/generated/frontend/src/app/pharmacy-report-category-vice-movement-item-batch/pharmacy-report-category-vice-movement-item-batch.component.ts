import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacySaleReportControllerApi } from '../api/pharmacy-sale-report-controller.api';

@Component({
  selector: 'app-pharmacy-report-category-vice-movement-item-batch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createCategoryMovementReportByItemBatch2()" data-legacy-body>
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
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <!-- TODO(widget): p:autoComplete bound to category not emitted: entity_converter_not_proven:source_shape (rendered) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to pharmacySaleReportController.categoryMovementReportRows not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class PharmacyReportCategoryViceMovementItemBatchComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacySaleReportController: { fromDate: string | null; toDate: string | null; totalOpdSale: number | null; totalInwardIssue: number | null; totalDepartmentIssue: number | null; totalPurchaseValue: number | null } = { fromDate: null, toDate: null, totalOpdSale: null, totalInwardIssue: null, totalDepartmentIssue: null, totalPurchaseValue: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacySaleReportControllerApi: PharmacySaleReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacySaleReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.fromDate', error); },
    });
    this.pharmacySaleReportControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacySaleReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacySaleReportController.toDate', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalOpdSale().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalOpdSale = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalOpdSale', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalInwardIssue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalInwardIssue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalInwardIssue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalDepartmentIssue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalDepartmentIssue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalDepartmentIssue', error); },
    });
    this.pharmacySaleReportControllerApi.getTotalPurchaseValue().subscribe({
      next: (value) => { this.pharmacySaleReportController.totalPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacySaleReportController.totalPurchaseValue', error); },
    });
  }

  protected createCategoryMovementReportByItemBatch2(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_annotation_unproven: pharmacySaleReportController.createCategoryMovementReportByItemBatch2
    // business logic not yet extracted for createCategoryMovementReportByItemBatch2 — see eir::uir's module docs
    console.warn("createCategoryMovementReportByItemBatch2: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyPurchaseControllerApi } from '../api/pharmacy-purchase-controller.api';

@Component({
  selector: 'app-pharmacy-report-purchase-bills-by-department',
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
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="fromDate" type="text" formControlName="fromDate" />
      <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
      <!-- TODO(widget): p:autoComplete bound to department not emitted: widget_attributes_unsupported (rendered) -->
      <button type="button" (click)="createGrnAndPurchaseBillsWithCancellsAndReturnsOfSingleDepartment()" [disabled]="submitting()">Fill All</button>
      <button type="button" (click)="createOnlyGrnBillsWithCancellsAndReturnsOfSingleDepartment()" [disabled]="submitting()">GRN Only</button>
      <button type="button" (click)="createOnlyPurchaseBillsWithCancellsAndReturnsOfSingleDepartment()" [disabled]="submitting()">Purchase Only</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyPurchaseController.billListWithTotals.bills not emitted: table_attributes_unsupported (column:headerText, column:sortBy, columnGroup, sortBy) -->
    </form>
  `,
})
export class PharmacyReportPurchaseBillsByDepartmentComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected pharmacyPurchaseController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyPurchaseControllerApi: PharmacyPurchaseControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyPurchaseControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyPurchaseController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.fromDate', error); },
    });
    this.pharmacyPurchaseControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyPurchaseController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('pharmacyPurchaseController.toDate', error); },
    });
  }

  protected createGrnAndPurchaseBillsWithCancellsAndReturnsOfSingleDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyPurchaseController.createGrnAndPurchaseBillsWithCancellsAndReturnsOfSingleDepartment
    // business logic not yet extracted for createGrnAndPurchaseBillsWithCancellsAndReturnsOfSingleDepartment — see eir::uir's module docs
    console.warn("createGrnAndPurchaseBillsWithCancellsAndReturnsOfSingleDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOnlyGrnBillsWithCancellsAndReturnsOfSingleDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyPurchaseController.createOnlyGrnBillsWithCancellsAndReturnsOfSingleDepartment
    // business logic not yet extracted for createOnlyGrnBillsWithCancellsAndReturnsOfSingleDepartment — see eir::uir's module docs
    console.warn("createOnlyGrnBillsWithCancellsAndReturnsOfSingleDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createOnlyPurchaseBillsWithCancellsAndReturnsOfSingleDepartment(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyPurchaseController.createOnlyPurchaseBillsWithCancellsAndReturnsOfSingleDepartment
    // business logic not yet extracted for createOnlyPurchaseBillsWithCancellsAndReturnsOfSingleDepartment — see eir::uir's module docs
    console.warn("createOnlyPurchaseBillsWithCancellsAndReturnsOfSingleDepartment: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

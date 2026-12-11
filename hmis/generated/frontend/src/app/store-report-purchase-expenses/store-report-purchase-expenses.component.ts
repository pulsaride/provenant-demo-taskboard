import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StorePurchaseControllerApi } from '../api/store-purchase-controller.api';

@Component({
  selector: 'app-store-report-purchase-expenses',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createPurchaseExpencess()" data-legacy-body>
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
      <input id="frmDate" type="text" formControlName="frmDate" />
      <!-- TODO(widget-attributes): attributes bound to frmDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(ui_text): label_not_extracted -->
      <input id="toDate" type="text" formControlName="toDate" />
      <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: class, inputStyleClass, pattern -->
      <!-- TODO(widget): p:autoComplete bound to item not emitted: widget_attributes_unsupported (queryDelay) -->
      <button type="submit" [disabled]="submitting()">Process</button>
      <!-- TODO(widget): p:dataTable bound to storePurchaseController.billExpenses not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
    </form>
  `,
})
export class StoreReportPurchaseExpensesComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    frmDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected storePurchaseController: { frmDate: string | null; toDate: string | null; total: number | null } = { frmDate: null, toDate: null, total: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly storePurchaseControllerApi: StorePurchaseControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.storePurchaseControllerApi.getFrmDate().subscribe({
      next: (value) => { this.storePurchaseController.frmDate = value; if (value != null) { this.form.patchValue({ frmDate: value }); } },
      error: (error: unknown) => { console.error('storePurchaseController.frmDate', error); },
    });
    this.storePurchaseControllerApi.getToDate().subscribe({
      next: (value) => { this.storePurchaseController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('storePurchaseController.toDate', error); },
    });
    this.storePurchaseControllerApi.getTotal().subscribe({
      next: (value) => { this.storePurchaseController.total = value;  },
      error: (error: unknown) => { console.error('storePurchaseController.total', error); },
    });
  }

  protected createPurchaseExpencess(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: storePurchaseController.createPurchaseExpencess
    // business logic not yet extracted for createPurchaseExpencess — see eir::uir's module docs
    console.warn("createPurchaseExpencess: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

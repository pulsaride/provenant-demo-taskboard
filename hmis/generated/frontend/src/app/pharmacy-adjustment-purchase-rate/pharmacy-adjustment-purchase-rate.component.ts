import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';

@Component({
  selector: 'app-pharmacy-adjustment-purchase-rate',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1531')) {
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <!-- TODO(widget): p:autoComplete bound to amp not emitted: entity_converter_not_proven:force_selection_absent (maxResults, queryDelay) -->
        <button type="button" (click)="fillAmpStocks()" [disabled]="submitting()">List All Batches</button>
        <button type="button" (click)="fillAmpStocksWithPositiveQty()" [disabled]="submitting()">List Current Stock</button>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="form-control" placeholder="Enter reason for purchase rate adjustment..." rows="3"></textarea>
        <button type="button" (click)="adjustPurchaseRates()" [disabled]="submitting()">Adjust All Purchase Rates</button>
        <button type="button" (click)="adjustPurchaseRates()" [disabled]="submitting()">Send for Approval</button>
      <!-- TODO(widget): p:dataTable bound to pharmacyAdjustmentController.ampStock not emitted: table_attributes_unsupported (column:sortBy) -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Adjustment</button>
      }
    </form>
  `,
})
export class PharmacyAdjustmentPurchaseRateComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected pharmacyAdjustmentController: { comment: string | null } = { comment: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyAdjustmentControllerApi: PharmacyAdjustmentControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-purchase-rate-xhtml');
    this.pharmacyAdjustmentControllerApi.getComment().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.comment = value; if (value != null) { this.form.patchValue({ comment: value }); } },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.comment', error); },
    });
  }

  protected fillAmpStocks(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.fillAmpStocks().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillAmpStocks', error);
        this.submitting.set(false);
      },
    });
  }

  protected fillAmpStocksWithPositiveQty(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: pharmacyAdjustmentController.fillAmpStocksWithPositiveQty
    // business logic not yet extracted for fillAmpStocksWithPositiveQty — see eir::uir's module docs
    console.warn("fillAmpStocksWithPositiveQty: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected adjustPurchaseRates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): form_body_not_proven:iteration_variable_written: pharmacyAdjustmentController.adjustPurchaseRates
    // business logic not yet extracted for adjustPurchaseRates — see eir::uir's module docs
    console.warn("adjustPurchaseRates: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected makeNull(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyAdjustmentControllerApi.makeNull().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('makeNull', error);
        this.submitting.set(false);
      },
    });
  }
}

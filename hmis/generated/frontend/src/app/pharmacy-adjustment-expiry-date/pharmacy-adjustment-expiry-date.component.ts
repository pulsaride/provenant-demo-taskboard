import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyAdjustmentControllerApi } from '../api/pharmacy-adjustment-controller.api';
import { PharmacyAdjustmentControllerSelectedStockDtoView } from '../api/models';

@Component({
  selector: 'app-pharmacy-adjustment-expiry-date',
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
        <label>Item</label>
        <!-- TODO(widget): p:autoComplete bound to amp not emitted: entity_converter_not_proven:force_selection_absent (maxResults, queryDelay) -->
        <button type="button" (click)="fillAmpStocks()" [disabled]="submitting()">List All Batches</button>
        <button type="button" (click)="fillAmpStocksWithPositiveQty()" [disabled]="submitting()">List Current Stock</button>
        <label>Batches</label>
      <!-- TODO(widget): p:dataTable bound to pharmacyAdjustmentController.ampStock not emitted: table_attributes_unsupported (ajax, column:sortBy, selection, selectionMode) -->
        <label>Stock ID</label>
        <label>:</label>
        <span>{{ displayValues.stockId }}</span>
        <label>Item ID</label>
        <label>:</label>
        <span>{{ displayValues.itemBatchId }}</span>
        <label>Item Name</label>
        <label>:</label>
        <span>{{ displayValues.itemName }}</span>
        <label>Item Code</label>
        <label>:</label>
        <span>{{ displayValues.code }}</span>
        <label>Purchase Rate</label>
        <label>:</label>
        <span>{{ displayValues.purchaseRate }}</span>
        <label>Retail Sale Rate</label>
        <label>:</label>
        <span>{{ displayValues.retailRate }}</span>
        <label>Wholesale Rate</label>
        <label>:</label>
        <span>{{ displayValues.wholesaleRate }}</span>
        <label>Cost Rate</label>
        <label>:</label>
        <span>{{ displayValues.costRate }}</span>
        <label>Stocks</label>
        <label>:</label>
        <span>{{ displayValues.stockQty }}</span>
        <label>Expiry</label>
        <label>:</label>
        <span>{{ displayValues.dateOfExpire }}</span>
        <label>New Expiry Date</label>
        <!-- TODO(widget): p:calendar bound to exDate not emitted: widget_type_unproven (autocomplete, inputStyleClass, locale) -->
        <label>Comment</label>
        <!-- TODO(ui_text): label_not_extracted -->
        <textarea id="comment" formControlName="comment" class="w-100"></textarea>
        <button type="button" (click)="adjustExDate()" [disabled]="submitting()">Make Adjustment</button>
        <button type="button" (click)="adjustExDate()" [disabled]="submitting()">Send for Approval</button>
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
        <button type="button" (click)="makeNull()" [disabled]="submitting()">New Adjustment</button>
      }
      <!-- TODO(p:commandButton event=action process=acAmp btnListAll update=tblStocks) bound to pharmacyAdjustmentController.fillAmpStocks: ajax_process_target_unresolved:acAmp -->
      <!-- TODO(p:commandButton event=action process=acAmp btnListCurrent update=tblStocks) bound to pharmacyAdjustmentController.fillAmpStocksWithPositiveQty: ajax_process_target_unresolved:acAmp -->
      <!-- TODO(p:ajax event=rowSelect update=:#&#123;p:resolveFirstComponentWithId(&#39;det&#39;,view).clientId&#125;) bound to pharmacyAdjustmentController.ampStock: ajax_owner_not_emitted -->
      <!-- TODO(p:ajax event=rowUnselect update=:#&#123;p:resolveFirstComponentWithId(&#39;det&#39;,view).clientId&#125;) bound to pharmacyAdjustmentController.ampStock: ajax_owner_not_emitted -->
    </form>
  `,
})
export class PharmacyAdjustmentExpiryDateComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { stockId: number; itemBatchId: number; itemName: string; code: string; purchaseRate: number; retailRate: number; wholesaleRate: number; costRate: number; stockQty: number; dateOfExpire: string } = { stockId: 0, itemBatchId: 0, itemName: '', code: '', purchaseRate: 0, retailRate: 0, wholesaleRate: 0, costRate: 0, stockQty: 0, dateOfExpire: '' };
  protected readonly form = this.fb.nonNullable.group({
    comment: [''],
  });


  protected pharmacyAdjustmentController: { selectedStockDto: PharmacyAdjustmentControllerSelectedStockDtoView | null; exDate: string | null; comment: string | null } = { selectedStockDto: null, exDate: null, comment: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-adjustments-pharmacy-adjustment-expiry-date-xhtml');
    this.pharmacyAdjustmentControllerApi.getSelectedStockDto().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.selectedStockDto = value;  },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.selectedStockDto', error); },
    });
    this.pharmacyAdjustmentControllerApi.getExDate().subscribe({
      next: (value) => { this.pharmacyAdjustmentController.exDate = value; /* TODO(read): scalar_control_not_proven: pharmacyAdjustmentController.exDate */ },
      error: (error: unknown) => { console.error('pharmacyAdjustmentController.exDate', error); },
    });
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

  protected adjustExDate(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:exDate:widget_type_unproven: pharmacyAdjustmentController.adjustExDate
    // business logic not yet extracted for adjustExDate — see eir::uir's module docs
    console.warn("adjustExDate: business logic not yet extracted — see eir::uir's module docs");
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

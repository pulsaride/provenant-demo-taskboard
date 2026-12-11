import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyDailyStockDrillDownLevel1ControllerApi } from '../api/pharmacy-daily-stock-drill-down-level1-controller.api';
import { BillTypeAtomic } from '../api/models';

@Component({
  selector: 'app-daily-stock-values-drill-down-level1-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToLevel1()" data-legacy-body>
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
      <button type="submit" class="ui-button-secondary" [disabled]="submitting()">Back to Level 1</button>
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.site.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.department.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.transactionType }}</span>
      @for (a of pharmacyDailyStockDrillDownLevel1Controller.selectedAtomics; track $index) {
      <!-- TODO(widget): output bound to a.label not emitted: read_property_of_non_record -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      }
      <span>{{ displayValues.fromDate }}</span>
      <span>{{ displayValues.toDate }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.institution.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.site.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.department.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.transactionType }}</span>
      @for (a of pharmacyDailyStockDrillDownLevel1Controller.selectedAtomics; track $index) {
      <!-- TODO(widget): output bound to a.label not emitted: read_property_of_non_record -->
        <!-- TODO(ui_text): conditional_rendering:content_not_static -->
      }
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.transactionType not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockDrillDownLevel1Controller.bundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action onclick=window.print(); return false;) bound to offset:7824: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=window.print(); return false;) bound to offset:7824: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DailyStockValuesDrillDownLevel1PrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string; transactionType: unknown } = { fromDate: '', toDate: '', transactionType: null };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyDailyStockDrillDownLevel1Controller: { fromDate: string | null; toDate: string | null; selectedAtomics: BillTypeAtomic[] } = { fromDate: null, toDate: null, selectedAtomics: [] };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly pharmacyDailyStockDrillDownLevel1ControllerApi: PharmacyDailyStockDrillDownLevel1ControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.fromDate', error); },
    });
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getToDate().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.toDate = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.toDate', error); },
    });
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.getSelectedAtomics().subscribe({
      next: (value) => { this.pharmacyDailyStockDrillDownLevel1Controller.selectedAtomics = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockDrillDownLevel1Controller.selectedAtomics', error); },
    });
  }

  protected navigateToLevel1(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDailyStockDrillDownLevel1ControllerApi.navigateToLevel1().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-stock-values-drill-down-level1');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToLevel1', error);
        this.submitting.set(false);
      },
    });
  }
}

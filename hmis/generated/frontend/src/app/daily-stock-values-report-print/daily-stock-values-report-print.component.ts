import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PharmacyDailyStockReportOptimizedControllerApi } from '../api/pharmacy-daily-stock-report-optimized-controller.api';

@Component({
  selector: 'app-daily-stock-values-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="navigateToDailyStockReport()" data-legacy-body>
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
      <button type="submit" class="ui-button-secondary" [disabled]="submitting()">← Back to Main Report</button>
      <span>{{ displayValues.fromDate }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.department.name not emitted: endpoint_not_available -->
      <span>{{ displayValues.fromDate }}</span>
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.department.name not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.openingStockValueAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.openingStockValueAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.openingStockValue not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.discount not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.serviceCharge not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacySalesByAdmissionTypeAndDiscountSchemeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyPurchaseByBillTypeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyTransferByBillTypeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): ui:repeat bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.rows not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.grossTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.netTotal not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.valueOfStocksAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.valueOfStocksAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.pharmacyAdjustmentsByBillTypeBundle.summaryRow.valueOfStocksAtRetailSaleRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.closingStockValueAtCostRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.closingStockValueAtPurchaseRate not emitted: endpoint_not_available -->
      <!-- TODO(widget): output bound to pharmacyDailyStockReportOptimizedController.dailyStockBalanceReport.closingStockValue not emitted: endpoint_not_available -->
      <!-- TODO(p:commandButton event=action onclick=window.print(); return false;) bound to offset:9377: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton event=action onclick=window.print(); return false;) bound to offset:9377: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class DailyStockValuesReportPrintComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string } = { fromDate: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyDailyStockReportOptimizedController: { fromDate: string | null } = { fromDate: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly pharmacyDailyStockReportOptimizedControllerApi: PharmacyDailyStockReportOptimizedControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyDailyStockReportOptimizedControllerApi.getFromDate().subscribe({
      next: (value) => { this.pharmacyDailyStockReportOptimizedController.fromDate = value;  },
      error: (error: unknown) => { console.error('pharmacyDailyStockReportOptimizedController.fromDate', error); },
    });
  }

  protected navigateToDailyStockReport(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.pharmacyDailyStockReportOptimizedControllerApi.navigateToDailyStockReport().subscribe({
      next: () => {
        void this.router.navigateByUrl('/daily-stock-values-report-optimized');
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('navigateToDailyStockReport', error);
        this.submitting.set(false);
      },
    });
  }
}

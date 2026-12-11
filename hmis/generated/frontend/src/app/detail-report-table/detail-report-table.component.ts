import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PharmacyControllerApi } from '../api/pharmacy-controller.api';

@Component({
  selector: 'app-detail-report-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to pharmacyController.bills not emitted: table_attributes_unsupported (column:class) -->
    </form>
  `,
})
export class DetailReportTableComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyController: { totalPurchase: number | null; totalCostValue: number | null; totalSaleValue: number | null; totalCashPurchaseValue: number | null; totalCreditPurchaseValue: number | null; totalCashCostValue: number | null; totalCreditCostValue: number | null; totalCashSaleValue: number | null; totalCreditSaleValue: number | null; totalNetTotal: number | null } = { totalPurchase: null, totalCostValue: null, totalSaleValue: null, totalCashPurchaseValue: null, totalCreditPurchaseValue: null, totalCashCostValue: null, totalCreditCostValue: null, totalCashSaleValue: null, totalCreditSaleValue: null, totalNetTotal: null };

  constructor(
    private readonly fb: FormBuilder,
    private readonly pharmacyControllerApi: PharmacyControllerApi,
  ) {}
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewBillByAtomicBillTypeByBillId(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/inventoryReports/grn_report_includes/detail_report_table.xhtml)
  // TODO(nav): outcome (none) unresolved: action_method_non_literal_return; action method navigateToViewPo(path): argument binding unproven, no call emitted (source: src/main/webapp/reports/inventoryReports/grn_report_includes/detail_report_table.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.pharmacyControllerApi.getTotalPurchase().subscribe({
      next: (value) => { this.pharmacyController.totalPurchase = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalPurchase', error); },
    });
    this.pharmacyControllerApi.getTotalCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalSaleValue', error); },
    });
    this.pharmacyControllerApi.getTotalCashPurchaseValue().subscribe({
      next: (value) => { this.pharmacyController.totalCashPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCashPurchaseValue', error); },
    });
    this.pharmacyControllerApi.getTotalCreditPurchaseValue().subscribe({
      next: (value) => { this.pharmacyController.totalCreditPurchaseValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCreditPurchaseValue', error); },
    });
    this.pharmacyControllerApi.getTotalCashCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCashCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCashCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalCreditCostValue().subscribe({
      next: (value) => { this.pharmacyController.totalCreditCostValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCreditCostValue', error); },
    });
    this.pharmacyControllerApi.getTotalCashSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalCashSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCashSaleValue', error); },
    });
    this.pharmacyControllerApi.getTotalCreditSaleValue().subscribe({
      next: (value) => { this.pharmacyController.totalCreditSaleValue = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalCreditSaleValue', error); },
    });
    this.pharmacyControllerApi.getTotalNetTotal().subscribe({
      next: (value) => { this.pharmacyController.totalNetTotal = value;  },
      error: (error: unknown) => { console.error('pharmacyController.totalNetTotal', error); },
    });
  }
}

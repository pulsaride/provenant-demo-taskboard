import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';
import { PharmacyStockTakeControllerVarianceDetailedRowsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-stock-take-variance-detailed',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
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
        <div class="container-fluid">
          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h2 class="mb-0">Stock Take Variance Detailed Report</h2>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): call bound to pharmacyStockTakeController.gotoViewVariance not emitted: endpoint_not_available -->
            </div>
            <div class="card-body">
              <!-- TODO(ui_text): panel_group_attribute:id -->
              <!-- TODO(ui_text): conditional_rendering:endpoint_not_available -->
              <!-- TODO(ui_text): conditional_rendering:content_not_static -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.institution.name not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.department.name not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.deptId not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.createdAt not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.institution.name not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.department.name not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.deptId not emitted: endpoint_not_available -->
              <!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.createdAt not emitted: endpoint_not_available -->
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.varianceDetailedRows not emitted: table_attributes_unsupported (column:class, column:sortBy) -->
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyStockTakeVarianceDetailedComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyStockTakeController: { varianceDetailedTotalQtyVariance: number | null; varianceDetailedTotalValueVarianceAtCostRate: number | null; varianceDetailedTotalValueVarianceAtRetailRate: number | null; varianceDetailedTotalValueVarianceAtPurchaseRate: number | null; varianceDetailedRows: PharmacyStockTakeControllerVarianceDetailedRowsView[] } = { varianceDetailedTotalQtyVariance: null, varianceDetailedTotalValueVarianceAtCostRate: null, varianceDetailedTotalValueVarianceAtRetailRate: null, varianceDetailedTotalValueVarianceAtPurchaseRate: null, varianceDetailedRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method gotoViewVariance(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_stock_take_variance_detailed.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_stock_take_variance?faces-redirect=true" -> /pharmacy-stock-take-variance; action method gotoViewVariance(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_stock_take_variance_detailed.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-variance-detailed-xhtml');
    this.pharmacyStockTakeControllerApi.getVarianceDetailedTotalQtyVariance().subscribe({
      next: (value) => { this.pharmacyStockTakeController.varianceDetailedTotalQtyVariance = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.varianceDetailedTotalQtyVariance', error); },
    });
    this.pharmacyStockTakeControllerApi.getVarianceDetailedTotalValueVarianceAtCostRate().subscribe({
      next: (value) => { this.pharmacyStockTakeController.varianceDetailedTotalValueVarianceAtCostRate = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.varianceDetailedTotalValueVarianceAtCostRate', error); },
    });
    this.pharmacyStockTakeControllerApi.getVarianceDetailedTotalValueVarianceAtRetailRate().subscribe({
      next: (value) => { this.pharmacyStockTakeController.varianceDetailedTotalValueVarianceAtRetailRate = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.varianceDetailedTotalValueVarianceAtRetailRate', error); },
    });
    this.pharmacyStockTakeControllerApi.getVarianceDetailedTotalValueVarianceAtPurchaseRate().subscribe({
      next: (value) => { this.pharmacyStockTakeController.varianceDetailedTotalValueVarianceAtPurchaseRate = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.varianceDetailedTotalValueVarianceAtPurchaseRate', error); },
    });
    this.pharmacyStockTakeControllerApi.getVarianceDetailedRows().subscribe({
      next: (value) => { this.pharmacyStockTakeController.varianceDetailedRows = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.varianceDetailedRows', error); },
    });
  }
}

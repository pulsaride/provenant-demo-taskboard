import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';
import { PharmacyStockTakeControllerVarianceRowsView } from '../api/models';

@Component({
  selector: 'app-pharmacy-stock-take-variance',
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
        <!-- TODO(ui_text): html_element_not_carried:style -->
        <div class="container-fluid">
          <div class="card">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h2 class="mb-0">Stock Take Variance Report</h2>
              <!-- TODO(ui_text): command_text_not_carried -->
              <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(widget): call bound to pharmacyStockTakeController.gotoViewVarianceDetailed not emitted: endpoint_not_available -->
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
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.varianceRows not emitted: table_attributes_unsupported (column:class, column:sortBy) -->
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class PharmacyStockTakeVarianceComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected pharmacyStockTakeController: { varianceRows: PharmacyStockTakeControllerVarianceRowsView[] } = { varianceRows: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}
  // TODO(nav): outcome null -> no navigation, the page is shown again; action method gotoViewVarianceDetailed(path): argument binding unproven, no call emitted (source: src/main/webapp/pharmacy/pharmacy_stock_take_variance.xhtml)
  // TODO(nav): outcome "/pharmacy/pharmacy_stock_take_variance_detailed?faces-redirect=true" -> /pharmacy-stock-take-variance-detailed; action method gotoViewVarianceDetailed(path): argument binding unproven, no call emitted; which outcome applies depends on business logic not yet extracted (source: src/main/webapp/pharmacy/pharmacy_stock_take_variance.xhtml)

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-variance-xhtml');
    this.pharmacyStockTakeControllerApi.getVarianceRows().subscribe({
      next: (value) => { this.pharmacyStockTakeController.varianceRows = value;  },
      error: (error: unknown) => { console.error('pharmacyStockTakeController.varianceRows', error); },
    });
  }
}

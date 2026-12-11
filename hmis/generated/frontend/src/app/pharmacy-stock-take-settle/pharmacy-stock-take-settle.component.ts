import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { PharmacyStockTakeControllerApi } from '../api/pharmacy-stock-take-controller.api';

@Component({
  selector: 'app-pharmacy-stock-take-settle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <form [formGroup]="form" (ngSubmit)="settleStockCount()" data-legacy-body>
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
            <div class="card-header"> Review Stock Count Bill </div>
            <div class="card-body">
              <div class="row mb-4">
                <div class="col-lg-8">
                  <table class="ui-panelgrid ui-panelgrid-blank">
                    <tbody>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Institution:</td>
                        <td class="ui-panelgrid-cell text-left"><!-- TODO(ui_text): text_expression_not_carried --></td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Department:</td>
                        <td class="ui-panelgrid-cell text-left"><!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.department.name not emitted: endpoint_not_available --></td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Department Type:</td>
                        <td class="ui-panelgrid-cell text-left"><!-- TODO(widget): output bound to pharmacyStockTakeController.snapshotBill.departmentType not emitted: endpoint_not_available --></td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Cost Value:</td>
                        <td class="ui-panelgrid-cell text-left">
                          <span>{{ displayValues.inMemoryCostTotal }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Purchase Value:</td>
                        <td class="ui-panelgrid-cell text-left">
                          <span>{{ displayValues.inMemoryPurchaseTotal }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="ui-panelgrid-cell text-right pr-3 font-weight-bold">Retail Value:</td>
                        <td class="ui-panelgrid-cell text-left">
                          <span>{{ displayValues.inMemoryRetailTotal }}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="col-lg-4 text-right">
                  <div class="btn-group" role="group">
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
                    <button type="submit" [disabled]="submitting()">Record Stock Counts to Start Stock Taking</button>
                  </div>
                </div>
              </div>
              <hr class="ui-separator">
      <!-- TODO(widget): p:dataTable bound to pharmacyStockTakeController.snapshotBill.billItems not emitted: table_attributes_unsupported (column:filterFunction, column:sortBy, sortMode) -->
              <div class="row mt-4">
                <div class="col-lg-8"></div>
                <div class="col-lg-4">
                  <div class="card">
                    <div class="card-header" style="background-color: #495057; color: white;"> Total Stock Value </div>
                    <div class="card-body p-0">
                      <table class="table table-sm mb-0">
                        <tbody>
                          <tr style="background-color: #d4edda;">
                            <td style="font-weight: bold; color: #155724; padding: 10px 15px;">Cost Value</td>
                            <td style="font-weight: bold; color: #155724; text-align: right; font-size: 1.2rem; padding: 10px 15px;">
                              <span>{{ displayValues.inMemoryCostTotal }}</span>
                            </td>
                          </tr>
                          <tr style="background-color: #cce5ff;">
                            <td style="font-weight: bold; color: #004085; padding: 10px 15px;">Purchase Value</td>
                            <td style="font-weight: bold; color: #004085; text-align: right; font-size: 1.2rem; padding: 10px 15px;">
                              <span>{{ displayValues.inMemoryPurchaseTotal }}</span>
                            </td>
                          </tr>
                          <tr style="background-color: #fff3cd;">
                            <td style="font-weight: bold; color: #856404; padding: 10px 15px;">Retail Value</td>
                            <td style="font-weight: bold; color: #856404; text-align: right; font-size: 1.2rem; padding: 10px 15px;">
                              <span>{{ displayValues.inMemoryRetailTotal }}</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      <button type="button" routerLink="/pharmacy-stock-take">pharmacy-stock-take</button>
    </form>
  `,
})
export class PharmacyStockTakeSettleComponent {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { inMemoryCostTotal: number; inMemoryPurchaseTotal: number; inMemoryRetailTotal: number } = { inMemoryCostTotal: 0, inMemoryPurchaseTotal: 0, inMemoryRetailTotal: 0 };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly pharmacyStockTakeControllerApi: PharmacyStockTakeControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-pharmacy-pharmacy-stock-take-settle-xhtml');
  }

  protected settleStockCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_non_literal_return (source: src/main/webapp/pharmacy/pharmacy_stock_take_settle.xhtml)
    this.pharmacyStockTakeControllerApi.settleStockCount().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('settleStockCount', error);
        this.submitting.set(false);
      },
    });
  }
}

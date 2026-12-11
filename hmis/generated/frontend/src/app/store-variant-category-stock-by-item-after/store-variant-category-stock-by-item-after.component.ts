import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { AdminChangePasswordComponent } from '../admin-change-password/admin-change-password.component';
import { EzcompLoginComponent } from '../ezcomp-login/ezcomp-login.component';
import { FirstLoginComponent } from '../first-login/first-login.component';
import { MenuComponent } from '../menu/menu.component';
import { MyAuthenticatorComponent } from '../my-authenticator/my-authenticator.component';
import { SelectDepartmentComponent } from '../select-department/select-department.component';
import { ReportsStockVariantApi } from '../api/reports-stock-variant.api';
import { ReportsStockVariantRecordedBillAfterView, ReportsStockVariantRecordsAfterView } from '../api/models';

@Component({
  selector: 'app-store-variant-category-stock-by-item-after',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, AdminChangePasswordComponent, EzcompLoginComponent, FirstLoginComponent, MenuComponent, MyAuthenticatorComponent, SelectDepartmentComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveRecordAfter()" data-legacy-body>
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g59') && gates.gate('g1')) {
        <app-ezcomp-login></app-ezcomp-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g61')) {
        <app-menu></app-menu>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g60')) {
        <app-admin-change-password></app-admin-change-password>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1521')) {
        <app-my-authenticator></app-my-authenticator>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1518')) {
        <app-select-department></app-select-department>
      }
      @if (gates.gate('g66') && gates.gate('g1515')) {
        <app-first-login></app-first-login>
      }
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Department Stock Report by Batch</span></div>
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_incomplete_row -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <button type="submit" [disabled]="submitting()">Save Records</button>
            <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to reportsStockVariant.recordsAfter not emitted: table_attributes_unsupported (column:headerText, columnGroup) -->
            <table class="ui-panelgrid" style="min-width: 100%;">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>________________________</label></td>
                  <td class="ui-panelgrid-cell"><label>________________________</label></td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Checked By</label></td>
                  <td class="ui-panelgrid-cell"><label>Pharmacist</label></td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"></td>
                  <td class="ui-panelgrid-cell"></td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>________________________</label></td>
                  <td class="ui-panelgrid-cell"><label>________________________</label></td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Auditor</label></td>
                  <td class="ui-panelgrid-cell"><label>Date</label></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </form>
  `,
})
export class StoreVariantCategoryStockByItemAfterComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsStockVariant: { recordedBillAfter: ReportsStockVariantRecordedBillAfterView | null; systemStockValue: number | null; systemStockValueAfter: number | null; recordsAfter: ReportsStockVariantRecordsAfterView[] } = { recordedBillAfter: null, systemStockValue: null, systemStockValueAfter: null, recordsAfter: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly reportsStockVariantApi: ReportsStockVariantApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-store-store-variant-category-stock-by-item-after-xhtml');
    this.reportsStockVariantApi.getRecordedBillAfter().subscribe({
      next: (value) => { this.reportsStockVariant.recordedBillAfter = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.recordedBillAfter', error); },
    });
    this.reportsStockVariantApi.getSystemStockValue().subscribe({
      next: (value) => { this.reportsStockVariant.systemStockValue = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.systemStockValue', error); },
    });
    this.reportsStockVariantApi.getSystemStockValueAfter().subscribe({
      next: (value) => { this.reportsStockVariant.systemStockValueAfter = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.systemStockValueAfter', error); },
    });
    this.reportsStockVariantApi.getRecordsAfter().subscribe({
      next: (value) => { this.reportsStockVariant.recordsAfter = value;  },
      error: (error: unknown) => { console.error('reportsStockVariant.recordsAfter', error); },
    });
  }

  protected saveRecordAfter(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(nav): outcome (none) unresolved: action_method_empty_outcome (source: src/main/webapp/store/store_variant_category_stock_by_item_after.xhtml)
    this.reportsStockVariantApi.saveRecordAfter().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('saveRecordAfter', error);
        this.submitting.set(false);
      },
    });
  }
}

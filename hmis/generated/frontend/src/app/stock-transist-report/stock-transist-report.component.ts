import { ChangeDetectionStrategy, Component } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ReportsStockApi } from '../api/reports-stock.api';

@Component({
  selector: 'app-stock-transist-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="fillAllStaffStockItems()">
      <div class="ui-panel">
        <div class="ui-panel-titlebar"><span class="ui-panel-title">Staff Stock Report by Batch</span></div>
        <div class="ui-panel-content">
          <!-- TODO(ui_text): layout_attributes_unsupported:class -->
          <button type="submit" [disabled]="submitting()">Fill</button>
          <!-- TODO(ui_text): command_text_not_carried -->
          <!-- TODO(ui_text): command_text_not_carried -->
          <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to reportsStock.billItems not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
        </div>
      </div>
    </form>
  `,
})
export class StockTransistReportComponent {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    private readonly reportsStockApi: ReportsStockApi,
  ) {}
  // TODO(nav): outcome "#" unresolved: target_view_not_captured (source: src/main/webapp/resources/ezcomp/pharmacy/stock_transist_report.xhtml@1291)

  protected fillAllStaffStockItems(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.reportsStockApi.fillAllStaffStockItems().subscribe({
      next: () => {
        this.submitting.set(false);
      },
      error: (error: unknown) => {
        console.error('fillAllStaffStockItems', error);
        this.submitting.set(false);
      },
    });
  }
}

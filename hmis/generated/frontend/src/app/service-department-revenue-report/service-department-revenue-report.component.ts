import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-service-department-revenue-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): command_text_not_carried -->
      <!-- TODO(ui_text): panel_group_attribute:id -->
      <table id="exportableTable" class="w-100 ui-datatable ui-widget ui-datatable-table ui-datatable-gridlines ">
        <thead>
          <tr>
            <th>Name</th>
            <th>Net Total</th>
            <th>Report Template Rows</th>
          </tr>
        </thead>
        <tbody>
      <!-- TODO(widget): ui:repeat bound to financialTransactionController.shiftEndBundles not emitted: endpoint_not_available -->
        </tbody>
      </table>
    </form>
  `,
})
export class ServiceDepartmentRevenueReportComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pharmacy-income-report-print',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(ui_text): head_not_carried:meta -->
      <!-- TODO(ui_text): script_not_carried -->
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <div>
        <!-- TODO(ui_text): command_text_not_carried -->
        <table class="printTable w-100">
          <thead>
            <tr>
              <th>Bill No</th>
              <th>Patient</th>
              <th>Date</th>
              <th class="text-end">Net Total</th>
              <th class="text-end">Cash</th>
              <th class="text-end">Card</th>
              <th class="text-end">Discount</th>
              <th class="text-end">Service Charge</th>
              <th class="text-end">Actual Total</th>
            </tr>
          </thead>
          <tbody>
      <!-- TODO(widget): ui:repeat bound to pharmacySummaryReportController.bundle.rows not emitted: endpoint_not_available -->
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3" class="text-end fw-bold">Total:</td>
              <td class="text-end"> <!-- TODO(widget): output bound to pharmacySummaryReportController.bundle.summaryRow.netTotal not emitted: endpoint_not_available --> </td>
              <td class="text-end"> <!-- TODO(widget): output bound to pharmacySummaryReportController.bundle.summaryRow.cashValue not emitted: endpoint_not_available --> </td>
              <td class="text-end"> <!-- TODO(widget): output bound to pharmacySummaryReportController.bundle.summaryRow.cardValue not emitted: endpoint_not_available --> </td>
              <td class="text-end"> <!-- TODO(widget): output bound to pharmacySummaryReportController.bundle.summaryRow.discount not emitted: endpoint_not_available --> </td>
              <td class="text-end"> <!-- TODO(widget): output bound to pharmacySummaryReportController.bundle.summaryRow.serviceCharge not emitted: endpoint_not_available --> </td>
              <td class="text-end"> <!-- TODO(widget): output bound to pharmacySummaryReportController.bundle.summaryRow.grossTotal not emitted: endpoint_not_available --> </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <!-- TODO(p:commandButton class=screenOnly ui-button-warning m-1 event=action onclick=window.print();) bound to offset:1293: ajax_owner_not_emitted -->
      <!-- TODO(p:commandButton class=screenOnly ui-button-warning m-1 event=action onclick=window.print();) bound to offset:1293: ajax_script_not_carried:onclick -->
    </form>
  `,
})
export class PharmacyIncomeReportPrintComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}

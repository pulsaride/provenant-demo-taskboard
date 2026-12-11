import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';
import { ReportsControllerApi } from '../api/reports-controller.api';

@Component({
  selector: 'app-cc-bill-wise-detail-summary-with-letter-and-test-name',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): html_element_not_carried:style -->
      <!-- TODO(ui_text): panel_group_attribute:id -->
      <div class="paper">
        <div class="d-grid data">
          <span>{{ displayValues.currentDate }}</span>
          <span><!-- TODO(widget): output bound to reportsController.collectingCentre.name not emitted: endpoint_not_available -->,</span>
          <span><!-- TODO(widget): output bound to reportsController.collectingCentre.address not emitted: endpoint_not_available -->.</span>
          <br>
          Dear Sir/Madam,
        </div>
        <div class="header"> SETTLEMENT OF INVESTIGATION BILL </div>
        <div class="d-flex data mb-2">
          Period :
          <span>{{ displayValues.fromDate }}</span>
          to
          <span>{{ displayValues.toDate }}</span>
        </div>
        <div>
          <table>
            <thead>
              <tr>
                <th style="width: 10mm; font-weight: 700;"> S.No </th>
                <th style="width: 45mm;font-weight: 700;"> Bill No (Invoice No) </th>
                <th style="width: 30mm; font-weight: 700; text-align: left;"> Ref. No (Leaf No) </th>
                <th style="width: 40mm; font-weight: 700; text-align: left;"> Bill Date </th>
                <th style="width: 55mm; font-weight: 700;"> Patient Name </th>
                <th style="width: 35mm; font-weight: 700;"> Test Name </th>
                <th style="width: 25mm; font-weight: 700; text-align: right;"> Hospital Fee </th>
                <th style="width: 25mm; font-weight: 700; text-align: right;"> Professional Fee </th>
                <th style="width: 25mm; font-weight: 700; text-align: right;"> Net Amount </th>
              </tr>
            </thead>
            <tbody>
      <!-- TODO(widget): ui:repeat bound to reportsController.bundle.reportTemplateRows not emitted: endpoint_not_available -->
            </tbody>
            <tfoot>
              <tr>
                <td style="width: 10mm;"></td>
                <td style="width: 45mm; text-align: left;"></td>
                <td style="width: 30mm; text-align: left;"></td>
                <td style="width: 40mm; text-align: left;"></td>
                <td style="width: 55mm; text-align: right;"></td>
                <td style="width: 35mm; text-align: right;"></td>
                <td style="width: 25mm; text-align: right;"> <!-- TODO(widget): output bound to reportsController.bundle.hospitalTotal not emitted: endpoint_not_available --> </td>
                <td style="width: 25mm; text-align: right;"> <!-- TODO(widget): output bound to reportsController.bundle.staffTotal not emitted: endpoint_not_available --> </td>
                <td style="width: 25mm; text-align: right;"> <!-- TODO(widget): output bound to reportsController.bundle.total not emitted: endpoint_not_available --> </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div id="report-end">
          <div>
            <!-- TODO(ui_text): output_label_text_not_carried -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <span>{{ displayValues.nameWithTitle }}</span>
          </div>
          <!-- TODO(ui_text): output_label_text_not_carried -->
          <div class="data mt-2">
            <span>{{ displayValues.currentDate }}</span>
          </div>
        </div>
      </div>
    </form>
  `,
})
export class CcBillWiseDetailSummaryWithLetterAndTestNameComponent implements OnInit {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { currentDate: string; fromDate: string; toDate: string; nameWithTitle: string } = { currentDate: '', fromDate: '', toDate: '', nameWithTitle: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  protected reportsController: { currentDate: string | null; fromDate: string | null; toDate: string | null } = { currentDate: null, fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
    private readonly reportsControllerApi: ReportsControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.reportsControllerApi.getCurrentDate().subscribe({
      next: (value) => { this.reportsController.currentDate = value;  },
      error: (error: unknown) => { console.error('reportsController.currentDate', error); },
    });
    this.reportsControllerApi.getFromDate().subscribe({
      next: (value) => { this.reportsController.fromDate = value;  },
      error: (error: unknown) => { console.error('reportsController.fromDate', error); },
    });
    this.reportsControllerApi.getToDate().subscribe({
      next: (value) => { this.reportsController.toDate = value;  },
      error: (error: unknown) => { console.error('reportsController.toDate', error); },
    });
  }
}

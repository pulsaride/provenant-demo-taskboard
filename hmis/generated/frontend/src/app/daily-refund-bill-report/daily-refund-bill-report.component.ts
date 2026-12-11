import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';

@Component({
  selector: 'app-daily-refund-bill-report',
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
      @if (gates.gate('g66') && gates.gate('g6') && gates.gate('g1517') && gates.gate('g1514') && gates.gate('g1520') && gates.gate('g1527')) {
        <div class="ui-panel">
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Get Cancelled Or Refund Bill Report</span></div>
          <div class="ui-panel-content">
            <table class="ui-panelgrid">
              <tbody>
                <tr>
                  <td class="ui-panelgrid-cell"><label>From Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>To Date</label></td>
                  <td class="ui-panelgrid-cell">
                    <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                  </td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Select the Department:</label></td>
                  <td class="ui-panelgrid-cell"></td>
                </tr>
                <tr>
                  <td class="ui-panelgrid-cell"><label>Get total:</label></td>
                  <td class="ui-panelgrid-cell"></td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.bills not emitted: table_attributes_unsupported (column:headerText, column:sortBy) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class DailyRefundBillReportComponent implements OnInit {
  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-daily-refund-bill-report-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
  }
}

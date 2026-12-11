import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportControllerApi } from '../api/channel-report-controller.api';
import { ChannelReportControllerChannelSummaryView } from '../api/models';

@Component({
  selector: 'app-channel-report-cashier-summery-by-user',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createChannelCashierBillList()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Single Casheir Summary</span></div>
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>From Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="fromDate" type="text" formControlName="fromDate" />
                    <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label>To Date</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="toDate" type="text" formControlName="toDate" />
                    <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                  </td>
                </tr>
                <tr>
                  <td><label class="noPrintButton">User Name</label></td>
                  <td>
                    <!-- TODO(widget): p:autoComplete bound to webUser not emitted: entity_converter_not_proven:source_shape -->
                  </td>
                </tr>
              </tbody>
            </table>
            <table>
              <tbody>
                <tr>
                  <td></td>
                  <td>
                    <button type="submit" class="noPrintButton" [disabled]="submitting()">Process</button>
                  </td>
                  <td></td>
                  <td><!-- TODO(ui_text): command_text_not_carried --></td>
                  <td>
                    <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <div>
                  <!-- TODO(ui_text): output_label_text_not_carried -->
                  <label>From : </label>
                  <span>{{ displayValues.fromDate }}</span>
                  <label>  To :</label>
                  <span>{{ displayValues.toDate }}</span>
                </div>
                <table>
                  <tbody>
                    @for (i of channelReportController.channelSummary; track $index) {
                      <tr>
                        <td>
      <!-- TODO(widget): element bound to channelReportController.channelSummary not emitted: not_modelled_in_repeat -->
                        </td>
                        <td>
      <!-- TODO(widget): element bound to channelReportController.channelSummary not emitted: not_modelled_in_repeat -->
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
                <table>
                  <tbody>
                    <tr>
                      <td><!-- TODO(ui_text): output_label_text_not_carried --></td>
                    </tr>
                    <tr>
                      <td>
                        <br>
                      </td>
                    </tr>
                    <tr>
                      <td><label>............................</label></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div style="page-break-after: always;">
              <br>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportCashierSummeryByUserComponent implements OnInit {
  protected readonly submitting = signal(false);

  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { fromDate: string; toDate: string } = { fromDate: '', toDate: '' };
  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
  });


  protected channelReportController: { fromDate: string | null; toDate: string | null; channelSummary: ChannelReportControllerChannelSummaryView[] } = { fromDate: null, toDate: null, channelSummary: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportControllerApi: ChannelReportControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-report-cashier-summery-by-user-xhtml');
    this.channelReportControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.fromDate', error); },
    });
    this.channelReportControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportController.toDate', error); },
    });
    this.channelReportControllerApi.getChannelSummary().subscribe({
      next: (value) => { this.channelReportController.channelSummary = value;  },
      error: (error: unknown) => { console.error('channelReportController.channelSummary', error); },
    });
  }

  protected createChannelCashierBillList(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: entity_relation: channelReportController.createChannelCashierBillList
    // business logic not yet extracted for createChannelCashierBillList — see eir::uir's module docs
    console.warn("createChannelCashierBillList: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

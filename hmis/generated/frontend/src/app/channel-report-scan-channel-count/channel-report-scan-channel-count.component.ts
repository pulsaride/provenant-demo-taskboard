import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';

@Component({
  selector: 'app-channel-report-scan-channel-count',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createSpecilityWiseDoctorAppoinmentCount()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title"><label>Channel &amp; Scan Count</label></span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table class="ui-panelgrid">
                  <!-- TODO(ui_text): layout_id_not_carried -->
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>From Date</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="fromDate" type="text" formControlName="fromDate" />
                        <!-- TODO(widget-attributes): attributes bound to fromDate not reproduced: navigator, pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>To Date</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="toDate" type="text" formControlName="toDate" />
                        <!-- TODO(widget-attributes): attributes bound to toDate not reproduced: navigator, pattern -->
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Institution</label></td>
                      <td class="ui-panelgrid-cell"></td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Scan</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="scan" type="checkbox" formControlName="scan" />
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Session Date</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="sessoinDate" type="checkbox" formControlName="sessoinDate" />
                      </td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Only Paid</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(ui_text): label_not_extracted -->
                        <input id="paid" type="checkbox" formControlName="paid" />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="submit" [disabled]="submitting()">Process</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="submit" [disabled]="submitting()">Excel </button>
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelSummeryDateRangeBillTotalTables not emitted: table_attributes_unsupported (columnGroup, subTable) -->
              </div>
            </div>
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=:#&#123;p:resolveFirstComponentWithId(&#39;pan3&#39;,view).clientId&#125; pg1) bound to scan: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pan3&#39; -->
    </form>
  `,
})
export class ChannelReportScanChannelCountComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fromDate: [null as string | null],
    toDate: [null as string | null],
    scan: [false],
    sessoinDate: [false],
    paid: [false],
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null; scan: boolean | null; sessoinDate: boolean | null; paid: boolean | null } = { fromDate: null, toDate: null, scan: null, sessoinDate: null, paid: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-scan-channel-count-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; if (value != null) { this.form.patchValue({ fromDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; if (value != null) { this.form.patchValue({ toDate: value }); } },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
    this.channelReportTempControllerApi.getScan().subscribe({
      next: (value) => { this.channelReportTempController.scan = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.scan */ },
      error: (error: unknown) => { console.error('channelReportTempController.scan', error); },
    });
    this.channelReportTempControllerApi.getSessoinDate().subscribe({
      next: (value) => { this.channelReportTempController.sessoinDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.sessoinDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.sessoinDate', error); },
    });
    this.channelReportTempControllerApi.getPaid().subscribe({
      next: (value) => { this.channelReportTempController.paid = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.paid */ },
      error: (error: unknown) => { console.error('channelReportTempController.paid', error); },
    });
  }

  protected createSpecilityWiseDoctorAppoinmentCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): accessor_not_proven: channelReportTempController.createSpecilityWiseDoctorAppoinmentCount
    // business logic not yet extracted for createSpecilityWiseDoctorAppoinmentCount — see eir::uir's module docs
    console.warn("createSpecilityWiseDoctorAppoinmentCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-channel-report-agent-history',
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Channel Agent Reference Book</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <table class="ui-panelgrid">
                  <tbody>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>From Date</label></td>
                      <td class="ui-panelgrid-cell"></td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>To Date</label></td>
                      <td class="ui-panelgrid-cell"></td>
                    </tr>
                    <tr>
                      <td class="ui-panelgrid-cell"><label>Agent Name</label></td>
                      <td class="ui-panelgrid-cell"><!-- TODO(ui_text): static_text_not_carried:inside_component --></td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
                <!-- TODO(ui_text): command_text_not_carried -->
              </div>
            </div>
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
                <!-- TODO(widget): p:dataTable bound to channelReportControllerOld.agentHistorys not emitted: repeat_source_unproven -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportAgentHistoryComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-agent-history-xhtml');
  }
}

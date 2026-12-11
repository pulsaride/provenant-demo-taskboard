import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-channel-report-agent-referece-book-1',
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
        <!-- TODO(ui_text): layout_attributes_unsupported:header -->
        <div class="ui-panel">
          <div class="ui-panel-content">
            <table>
              <tbody>
                <tr>
                  <td><label>With Deleted Books</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="withRetiered" type="checkbox" formControlName="withRetiered" />
                  </td>
                </tr>
                <tr>
                  <td><label>Search By Agency</label></td>
                  <td>
                    <!-- TODO(ui_text): label_not_extracted -->
                    <input id="activeAdvanceOption" type="checkbox" formControlName="activeAdvanceOption" />
                  </td>
                </tr>
              </tbody>
            </table>
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <label>Agency</label>
            <!-- TODO(widget): p:autoComplete bound to ins not emitted: entity_converter_not_proven:converter_attribute (converter) -->
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <label>Book No</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="val1" type="text" formControlName="val1" />
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelReferenceBookRows not emitted: repeat_source_unproven -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=val1 val2 pgAdvan pgAdvan2) bound to activeAdvanceOption: ajax_without_listener_updates_view -->
    </form>
  `,
})
export class ChannelReportAgentRefereceBook1Component {
  protected readonly form = this.fb.nonNullable.group({
    withRetiered: [false],
    activeAdvanceOption: [false],
    val1: [''],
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-agent-referece-book-1-xhtml');
  }
}

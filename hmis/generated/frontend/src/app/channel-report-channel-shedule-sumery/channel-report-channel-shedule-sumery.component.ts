import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';

@Component({
  selector: 'app-channel-report-channel-shedule-sumery',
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
        <table>
          <tbody>
            <tr>
              <td>
                <div class="ui-panel">
                  <div class="ui-panel-titlebar"><span class="ui-panel-title">Session Detail Report</span></div>
                  <div class="ui-panel-content">
                    <table class="ui-panelgrid">
                      <tbody>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Speciality</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:autoComplete bound to speciality not emitted: entity_converter_not_proven:source_shape -->
                          </td>
                        </tr>
                        <tr>
                          <td class="ui-panelgrid-cell"><label>Doctor</label></td>
                          <td class="ui-panelgrid-cell">
                            <!-- TODO(widget): p:autoComplete bound to staff not emitted: entity_converter_not_proven:source_shape -->
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <!-- TODO(ui_text): command_text_not_carried -->
                    <div class="ui-panel noBorder summeryBorder">
                      <div class="ui-panel-content">
                        <!-- TODO(ui_text): layout_id_not_carried -->
                        <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelSheduleSummeryRows not emitted: repeat_source_unproven -->
                      </div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      }
      <!-- TODO(f:ajax event=itemSelect process=acSpeciality update=scStaff) bound to channelScheduleController.speciality: ajax_owner_not_emitted -->
    </form>
  `,
})
export class ChannelReportChannelSheduleSumeryComponent {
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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-channel-shedule-sumery-xhtml');
  }
}

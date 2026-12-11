import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';

@Component({
  selector: 'app-channel-report-agent-history-2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createAgentCreditLimitUpdateDetail()" data-legacy-body>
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
                      <td class="ui-panelgrid-cell"><label>Agent Name</label></td>
                      <td class="ui-panelgrid-cell">
                        <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                        <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                      </td>
                    </tr>
                  </tbody>
                </table>
                <!-- TODO(ui_text): layout_attributes_unsupported:class -->
                <button type="submit" [disabled]="submitting()">Fill</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
              </div>
            </div>
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.agentHistorys not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportAgentHistory2Component implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null } = { fromDate: null, toDate: null };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-agent-history-2-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
  }

  protected createAgentCreditLimitUpdateDetail(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.createAgentCreditLimitUpdateDetail
    // business logic not yet extracted for createAgentCreditLimitUpdateDetail — see eir::uir's module docs
    console.warn("createAgentCreditLimitUpdateDetail: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

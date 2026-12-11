import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-channel-report-cashier-summery-date-created-summery',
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
            <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
            <label>From Date</label>
            <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): conditional_rendering:expression_not_modelled -->
            <!-- TODO(ui_text): label_not_extracted -->
            <select id="billType" formControlName="billType">
              <option [ngValue]="null">Please Select a Type</option>
              @for (item of channelTypeOptions(); track $index) {
                <option [ngValue]="item.value">{{ item.label }}</option>
              }
            </select>
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
            <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelUserSummeryRows not emitted: repeat_source_unproven -->
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportCashierSummeryDateCreatedSummeryComponent implements OnInit {
  protected readonly channelTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportTempController: { fromDate: string | null } = { fromDate: null };

  protected enumController: { channelType: Record<string, string>[] } = { channelType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    protected readonly conversation: ConversationContext,
    private readonly channelReportTempControllerApi: ChannelReportTempControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-cashier-summery-date-created-summery-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.enumController.channelType = value;  },
      error: (error: unknown) => { console.error('enumController.channelType', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.channelTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.channelType items', error); },
    });
  }
}

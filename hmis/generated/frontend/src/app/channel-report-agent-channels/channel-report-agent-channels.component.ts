import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ChannelReportTemplateControllerApi } from '../api/channel-report-template-controller.api';
import { EnumControllerApi } from '../api/enum-controller.api';

@Component({
  selector: 'app-channel-report-agent-channels',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="createAgentBookings()" data-legacy-body>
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
          <div class="ui-panel-titlebar"><span class="ui-panel-title">Channel Agent Bookings</span></div>
          <div class="ui-panel-content">
            <div class="ui-panel">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_attributes_unsupported:child_rendered -->
                <label>From Date</label>
                <!-- TODO(widget): p:calendar bound to fromDate not emitted: widget_type_unproven -->
                <label>To Date</label>
                <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
                <label>Agent Name</label>
                <!-- TODO(widget): p:autoComplete bound to institution not emitted: entity_converter_not_proven:converter_attribute (converter) -->
                <!-- TODO(ui_text): static_text_not_carried:inside_component -->
                <label>Session Date</label>
                <!-- TODO(ui_text): label_not_extracted -->
                <input id="sessoinDate" type="checkbox" formControlName="sessoinDate" />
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
                <button type="submit" [disabled]="submitting()">Fill</button>
                <!-- TODO(ui_text): command_text_not_carried -->
                <button type="submit" class="noPrintButton" [disabled]="submitting()">Excel </button>
              </div>
            </div>
            <div class="ui-panel noBorder summeryBorder">
              <div class="ui-panel-content">
                <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTemplateController.channelBills not emitted: table_attributes_unsupported (column:headerText, column:rendered) -->
              </div>
            </div>
          </div>
        </div>
      }
    </form>
  `,
})
export class ChannelReportAgentChannelsComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly channelTypeOptions = signal<ReadonlyArray<{ label: string; value: unknown }>>([]);
  protected readonly form = this.fb.nonNullable.group({
    sessoinDate: [false],
    billType: [null], // TODO(initial_value): Java type not mapped to TypeScript (ts_type_unmapped); null is a placeholder, not the legacy default
  });


  protected channelReportTemplateController: { fromDate: string | null; toDate: string | null; sessoinDate: boolean | null; netTotalDoc: number | null; netTotal: number | null } = { fromDate: null, toDate: null, sessoinDate: null, netTotalDoc: null, netTotal: null };

  protected enumController: { channelType: Record<string, string>[] } = { channelType: [] };

  constructor(
    private readonly fb: FormBuilder,
    protected readonly gates: GateOutcomes,
    private readonly channelReportTemplateControllerApi: ChannelReportTemplateControllerApi,
    private readonly enumControllerApi: EnumControllerApi,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  /** Loads what the page reads (the JSF page-load, again after a command). */
  private load(): void {
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-agent-channels-xhtml');
    this.channelReportTemplateControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTemplateController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.fromDate', error); },
    });
    this.channelReportTemplateControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTemplateController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.toDate', error); },
    });
    this.channelReportTemplateControllerApi.getSessoinDate().subscribe({
      next: (value) => { this.channelReportTemplateController.sessoinDate = value; /* TODO(read): scalar_control_not_proven: channelReportTemplateController.sessoinDate */ },
      error: (error: unknown) => { console.error('channelReportTemplateController.sessoinDate', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.enumController.channelType = value;  },
      error: (error: unknown) => { console.error('enumController.channelType', error); },
    });
    this.channelReportTemplateControllerApi.getNetTotalDoc().subscribe({
      next: (value) => { this.channelReportTemplateController.netTotalDoc = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.netTotalDoc', error); },
    });
    this.channelReportTemplateControllerApi.getNetTotal().subscribe({
      next: (value) => { this.channelReportTemplateController.netTotal = value;  },
      error: (error: unknown) => { console.error('channelReportTemplateController.netTotal', error); },
    });
    this.enumControllerApi.getChannelType().subscribe({
      next: (value) => { this.channelTypeOptions.set(value as unknown as ReadonlyArray<{ label: string; value: unknown }>); },
      error: (error: unknown) => { console.error('enumController.channelType items', error); },
    });
  }

  protected createAgentBookings(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTemplateController.createAgentBookings
    // business logic not yet extracted for createAgentBookings — see eir::uir's module docs
    console.warn("createAgentBookings: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}

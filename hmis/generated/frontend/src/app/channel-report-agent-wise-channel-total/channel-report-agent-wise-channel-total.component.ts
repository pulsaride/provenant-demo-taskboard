import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GateOutcomes } from '../gates/gate-outcomes.service';
import { ConversationContext } from '../api/conversation';
import { ChannelReportTempControllerApi } from '../api/channel-report-temp-controller.api';

@Component({
  selector: 'app-channel-report-agent-wise-channel-total',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" data-legacy-body>
      <!-- TODO(call): enter_default_command_not_proven: several commands, Enter runs none -->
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
            <label>To Date</label>
            <!-- TODO(widget): p:calendar bound to toDate not emitted: widget_type_unproven -->
            <label>Count</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="count" type="checkbox" formControlName="count" />
            <label>By Date</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="byDate" type="checkbox" formControlName="byDate" />
            <label>Only Billed Agencies</label>
            <!-- TODO(ui_text): label_not_extracted -->
            <input id="billedAgencys" type="checkbox" formControlName="billedAgencys" />
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            @if ((channelReportTempController.count !== true)) {
              <!-- TODO(ui_text): label_not_extracted -->
              <input id="withOutDocPayment" type="checkbox" formControlName="withOutDocPayment" />
            }
            <!-- TODO(ui_text): layout_attributes_unsupported:class -->
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="createAgentWiseAppoinmentCount()" [disabled]="submitting()">Count</button>
            <!-- TODO(ui_text): panel_group_attribute:id -->
            <!-- TODO(ui_text): conditional_rendering:content_not_static -->
            <button type="button" (click)="createAgentWiseAppoinmentTotal()" [disabled]="submitting()">Totals</button>
            <!-- TODO(ui_text): command_text_not_carried -->
          </div>
        </div>
        <div class="ui-panel noBorder summeryBorder">
          <div class="ui-panel-content">
            <!-- TODO(ui_text): layout_id_not_carried -->
      <!-- TODO(widget): p:dataTable bound to channelReportTempController.channelSummeryDateRangeBillTotalTables not emitted: table_attributes_unsupported (columnGroup, subTable) -->
          </div>
        </div>
      }
      <!-- TODO(p:ajax event=change process=&#64;this update=pan1 pan2 :#&#123;p:resolveFirstComponentWithId(&#39;pan3&#39;,view).clientId&#125; pg1 ) bound to count: ajax_update_target_unresolved::#&#123;p:resolveFirstComponentWithId(&#39;pan3&#39; -->
    </form>
  `,
})
export class ChannelReportAgentWiseChannelTotalComponent implements OnInit {
  protected readonly submitting = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    count: [false],
    byDate: [false],
    billedAgencys: [false],
    withOutDocPayment: [false],
  });


  protected channelReportTempController: { fromDate: string | null; toDate: string | null; count: boolean | null; byDate: boolean | null; billedAgencys: boolean | null; withOutDocPayment: boolean | null } = { fromDate: null, toDate: null, count: null, byDate: null, billedAgencys: null, withOutDocPayment: null };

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
    this.gates.read('/api/application-gate/outcomes/src-main-webapp-channel-channel-report-agent-wise-channel-total-xhtml');
    this.channelReportTempControllerApi.getFromDate().subscribe({
      next: (value) => { this.channelReportTempController.fromDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.fromDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.fromDate', error); },
    });
    this.channelReportTempControllerApi.getToDate().subscribe({
      next: (value) => { this.channelReportTempController.toDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.toDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.toDate', error); },
    });
    this.channelReportTempControllerApi.getCount().subscribe({
      next: (value) => { this.channelReportTempController.count = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.count */ },
      error: (error: unknown) => { console.error('channelReportTempController.count', error); },
    });
    this.channelReportTempControllerApi.getByDate().subscribe({
      next: (value) => { this.channelReportTempController.byDate = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.byDate */ },
      error: (error: unknown) => { console.error('channelReportTempController.byDate', error); },
    });
    this.channelReportTempControllerApi.getBilledAgencys().subscribe({
      next: (value) => { this.channelReportTempController.billedAgencys = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.billedAgencys */ },
      error: (error: unknown) => { console.error('channelReportTempController.billedAgencys', error); },
    });
    this.channelReportTempControllerApi.getWithOutDocPayment().subscribe({
      next: (value) => { this.channelReportTempController.withOutDocPayment = value; /* TODO(read): scalar_control_not_proven: channelReportTempController.withOutDocPayment */ },
      error: (error: unknown) => { console.error('channelReportTempController.withOutDocPayment', error); },
    });
  }

  protected createAgentWiseAppoinmentCount(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTempController.createAgentWiseAppoinmentCount
    // business logic not yet extracted for createAgentWiseAppoinmentCount — see eir::uir's module docs
    console.warn("createAgentWiseAppoinmentCount: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }

  protected createAgentWiseAppoinmentTotal(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    // TODO(call): dto_not_derivable: control_unproven:fromDate:widget_type_unproven: channelReportTempController.createAgentWiseAppoinmentTotal
    // business logic not yet extracted for createAgentWiseAppoinmentTotal — see eir::uir's module docs
    console.warn("createAgentWiseAppoinmentTotal: business logic not yet extracted — see eir::uir's module docs");
    this.submitting.set(false);
  }
}
